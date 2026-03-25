import { isPlainObject } from '@leveris/library-utils/object'
import {
  isFunction,
  isUndefined,
} from '@leveris/library-utils/common'
import * as typeValidators from '@leveris/library-utils/typeValidators'
import * as validators from '@leveris/library-utils/modelValidators'

const contentTypeOptions = {
  formData: 'multipart/form-data',
  json: 'application/json',
}
const types = {
  any: 'any',
  string: 'string',
}

/**
 * Check if enpoint object contains request model
 * @param {Object?} endpoint
 * @returns {boolean}
 */
export const hasRequestModel = endpoint =>
  isPlainObject(endpoint) && isPlainObject(endpoint.requestModel)

/**
 * Check if endpoint object contains response model
 * @param {Object?} endpoint
 * @returns {boolean}
 */
export const hasResponseModel = endpoint =>
  // TODO temporary fix
  false && isPlainObject(endpoint) && isPlainObject(endpoint.responseModel)

/**
 * Validate endpoint data against the model
 * @param {Object} model
 * @param {Array?} contentTypes
 * @param {Object?} body
 * @param {boolean} isFormData
 * @param {Object?} ownValidators
 * @param {Object?} ownTypeValidators
 * @returns {boolean}
 */
export const validateBody = (
  model,
  contentTypes,
  body,
  isFormData,
  ownValidators,
  ownTypeValidators
) => {
  if (!isPlainObject(body)) {
    return 'Request body must be an object'
  }

  if (isFormData && !isFunction(FormData.prototype.get)) {
    return
  }

  // validate content type
  if (Array.isArray(contentTypes)) {
    if (isFormData && contentTypes.indexOf(contentTypeOptions.formData) === -1) {
      return `Request body cannot be of type ${contentTypeOptions.formData}`

    } else if (!isFormData && contentTypes.indexOf(contentTypeOptions.json) === -1) {
      return `Request body cannot be of type ${contentTypeOptions.json}`
    }
  }

  // validate each prop in the model
  const errors = Object.keys(model).reduce((reduced, prop) => {
    const val = isFormData
      ? body.get(prop)
      : body[prop]

    const error = validateProp(prop, model[prop], val, ownValidators, ownTypeValidators)
    if (error) {
      reduced.push(error)
    }

    return reduced
  }, [])

  if (errors.length) {
    return errors.flatMap(val => val)
  }
}

/**
 * Validate a body prop (and it's children recursively) against the model
 * @param {string} propName
 * @param {Object} model
 * @param {*} value
 * @param {Object?} ownValidators
 * @param {Object?} ownTypeValidators
 * @returns {string|Array}
 */
const validateProp = (propName, model, value, ownValidators, ownTypeValidators) => {
  const valueUndefined = isUndefined(value)
  const modelIsObject = isPlainObject(model)
  const modelIsString = typeof model === 'string'

  // first validate if it's required (by default it is)
  if (modelIsString || (modelIsObject && model.required !== false)) {
    const error = validators.required(value, propName)

    if (error) {
      return error
    }
  }

  // then validate the value type
  // but only if value is required
  // or is not undefined
  if (!valueUndefined
    || modelIsString
    || (modelIsObject && model.required !== false)) {
    let typeValidatorName = ''

    if (modelIsString) {
      typeValidatorName = model

    } else if (modelIsObject && typeof model.type === types.string) {
      typeValidatorName = model.type

    } else {
      return `Type not declared for '${propName}'`
    }

    // type 'any' allows for any content, no need to validate it
    if (typeValidatorName === types.any) {
      return
    }

    const allTypeValidators = {
      ...typeValidators,
      ...(isPlainObject(ownTypeValidators) ? ownTypeValidators : {}),
    }

    // some type names contain '-', and we cannot have that in a variable name
    typeValidatorName = typeValidatorName.replace('-', '')

    if (!isFunction(allTypeValidators[typeValidatorName])) {
      return `No type validator for '${typeValidatorName}'`
    }

    const typeError = allTypeValidators[typeValidatorName](value, propName)

    if (typeError) {
      return typeError
    }
  }

  // then validate against enum values if there are any
  if (Array.isArray(model.enumValues) && !valueUndefined) {
    const enumError = validators.enumValues(value, propName, model.enumValues)

    if (enumError) {
      return enumError
    }
  }

  // if the value is not undefined
  if (modelIsObject && !valueUndefined) {

    // validate against the rest of the validators
    const modelValidators = model.validators
    if (isPlainObject(modelValidators)) {
      const modelValidatorsKeys = Object.keys(modelValidators)
      const allValidators = {
        ...validators,
        ...(isPlainObject(ownValidators) ? ownValidators : {}),
      }

      const errors = modelValidatorsKeys
        .reduce((reduced, validationName) => {
          if (!isFunction(allValidators[validationName])) {
            reduced.push(`No validator called '${validationName}' for '${propName}'`)

          } else {
            const error = allValidators[validationName](
              value,
              propName,
              modelValidators[validationName]
            )

            if (error) {
              reduced.push(error)
            }
          }

          return reduced
        }, [])

      if (errors.length) {
        return errors.flatMap(val => val)
      }
    }

    // validate children if any
    const children = model.properties

    if (isPlainObject(children)) {

      const childrenErrors = Object.keys(children)
        .reduce((reduced, childName) => {

          // '*' is special case - that means this applies to all the children
          if (childName === '*') {

            if (isPlainObject(value)) {
              Object.keys(value).forEach(key => {
                const err = validateProp(
                  childName,
                  children[childName],
                  value[key],
                  ownValidators,
                  ownTypeValidators)

                if (err) {
                  reduced.push(err)
                }
              })

            } else if (Array.isArray(value)) {
              let errorsCount = 0
              let index = 0

              do {
                const err = validateProp(
                  `${propName}[${index}]`,
                  children[childName],
                  value[index],
                  ownValidators,
                  ownTypeValidators)

                index++
                if (err) {
                  reduced.push(err)
                  errorsCount++
                }
                // there may be a lot of items in an array
                // we don't want to kill the console and send a huge message to the logs
              } while (errorsCount < 10 && index < value.length)
            }

          } else if (isPlainObject(value)) {
            const err = validateProp(
              childName,
              children[childName],
              value[childName],
              ownValidators,
              ownTypeValidators)

            if (err) {
              reduced.push(err)
            }
          }

          return reduced
        }, [])

      if (childrenErrors.length) {
        return childrenErrors.flatMap(val => val)
      }
    }
  }
}

