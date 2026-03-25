import { isValidElementType } from 'react-is'
import momentjs from 'moment'
import PropTypes from 'prop-types'

/**
 * Custom prop type validation for momentjs
 * @param {*} prop
 * @param {string} propName
 * @param {string} componentName
 * @return {Error}
 */
const createErrorMessage = (prop, propName, componentName) => new Error(
  // eslint-disable-next-line max-len
  `Invalid prop \`${propName}\` of type \`${typeof prop}\` supplied to \`${componentName}\` expected \`moment\`.`
)

/**
 * Create is requered prop types
 * @param {function} validator
 * @return {function}
 */
const createIsRequiredPropTypes = validator => {

  /**
   * Custom prop type validation for momentjs
   * @param {Object} props
   * @param {string} propName
   * @param {string} componentName
   * @return {Error|undefined}
   */
  validator.isRequired = (props, propName, componentName) => {
    const prop = props[propName]

    if (prop === undefined) {
      return new Error(
        // eslint-disable-next-line max-len
        `The prop \`${propName}\` is marked as required in \`${componentName}\`, but its value is \`undefined\`.`
      )
    }
  }

  return validator
}

// New validators

/**
 * Custom prop type validation for momentjs
 * @param {Object} props
 * @param {string} propName
 * @param {string} componentName
 * @return {Error|undefined}
 */
const moment = (props, propName, componentName) => {
  const prop = props[propName]
  if (prop !== undefined && momentjs.isMoment(prop) === false) {
    return createErrorMessage(prop, propName, componentName)
  }
}

/**
 * Component prop type
 * @param {Object} props
 * @param {string} propName
 * @return {Error|undefined}
 */
const componentPropType = (props, propName) => {
  if (props[propName] && !isValidElementType(props[propName])) {
    return new Error(
      'Invalid prop `component` supplied to `App`: the prop is not a valid React component'
    )
  }
}

export default {
  moment: createIsRequiredPropTypes(moment),
  component: createIsRequiredPropTypes(componentPropType),
  stringOrNumber: PropTypes.oneOfType([ PropTypes.string, PropTypes.number ]),
}
