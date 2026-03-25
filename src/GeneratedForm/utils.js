import React from 'react'

import {
  isFunction,
} from '@leveris/library-utils/common'
import {
  prepareValidators,
} from '@leveris/form'

import {
  fieldTypes,
  fieldTypeMappings,
} from './constants'

/**
 * Fill the form blueprint with callbacks,
 * initial values and options
 *
 * @param {Object} blueprint
 * @param {Object} callbacks
 * @param {Object} initialValues
 * @param {Object} options
 * @returns {Object}
 */
export const createFormBlueprint =
  (blueprint = {}, callbacks = {}, initialValues = {}, options = {}) => {
    // on form submit callback
    if (isFunction(callbacks.onSubmit)) {
      blueprint.onSubmit = callbacks.onSubmit
    } else if (!isFunction(blueprint.onSubmit)) {
      blueprint.onSubmit = () => {}
    }

    // on submit click callback (parallel to submit event)
    if (isFunction(callbacks.submitClick)) {
      blueprint.submitClick = callbacks.submitClick
    } else if (!isFunction(blueprint.submitClick)) {
      blueprint.submitClick = () => {}
    }

    // on modal close (for forms in modals)
    if (isFunction(callbacks.onCancel)) {
      blueprint.onCancel = callbacks.onCancel
    } else if (!isFunction(blueprint.onCancel)) {
      blueprint.onCancel = () => {}
    }

    // field initial values and options
    blueprint.fields.forEach(field => {
      if (field.inputName) {
        field.initialValue = initialValues[field.inputName]
      }

      if (field.inputName && options[field.inputName]) {
        if (field.type === fieldTypes.radioGroup) {
          field.radios = options[field.inputName]
        } else if (field.type === fieldTypes.moneymodel) {
          field.currencyOptions = options[field.inputName]
        } else {
          field.options = options[field.inputName]
        }
      }

      if (field.componentName && options[field.componentName]) {
        field.options = options[field.componentName]
      }
    })

    return blueprint
  }

/**
 * Determine field name
 * @param {string} name
 * @param {string} type
 * @param {Object} inputNames
 * @returns {ReactElement}
 */
export const determineFieldName = (name = fieldTypes.input, type, inputNames) => {
  if (name && !inputNames[name]) {
    inputNames[name] = name

    return name

  } else {
    return generateFieldName(type, inputNames)
  }
}

/**
 * Generate field name
 * @param {string} type
 * @param {Object} inputNames
 * @returns {ReactElement}
 */
export const generateFieldName = (type, inputNames) => {
  let iter = 0
  let generatedName = ''

  do {
    generatedName = `${type}-${iter}`
    iter++
  } while (inputNames[generatedName])

  inputNames[generatedName] = generatedName

  return generatedName
}

/* eslint-enable react/no-multi-comp */
/**
 * Render input field
 * @param {Object} field
 * @returns {ReactElement}
 */
export const renderInputField = field => {
  const {
    inputName,
    componentName,
    component: Component,
    label,
    type = fieldTypes.input,
    initialValue,
    placeholder,
    options = [],
    formOptions = {},
    onChange,
    onBlur,
    onFocus,
    ...props
  } = field

  const {
    validators: fieldValidators,
    ...restFormOptions
  } = formOptions

  if (inputName) {
    const InputComponent = fieldTypeMappings[type]

    if (!InputComponent) {
      return false
    }

    if (type === fieldTypes.fileUpload) {
      return (
        <InputComponent
          key={inputName}
          inputName={inputName}
          initialValue={initialValue}
          placeholder={placeholder}
          label={label}
          options={options}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          formOptions={{
            validators: prepareValidators(fieldValidators),
            ...restFormOptions,
          }}
          {...props}
        >
          {label}
        </InputComponent>
      )
    } else {
      return (
        <InputComponent
          key={inputName}
          inputName={inputName}
          initialValue={initialValue}
          placeholder={placeholder}
          label={label}
          options={options}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          formOptions={{
            validators: prepareValidators(fieldValidators),
            ...restFormOptions,
          }}
          {...props}
        />
      )
    }
  } else if (componentName && Component) {
    return (
      <Component
        key={componentName}
        {...options}
        {...props}
      />
    )
  }

  return false
}
