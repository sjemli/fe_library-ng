import { HAS_ERROR_CLASS_NAME } from '@leveris/library-common/constants/input'
import { generateKey } from './math'
import { isUndefined, isDefined, isFunction } from './common'
import { composeClassName, mapCodelistToOptions } from './components'
import { isPlainObject } from './object'
import { momentNow } from './time'

/**
 * Set component id
 *
 * @param {ReactElement} componentInstance
 */
export function setLocalId(componentInstance) {
  const {
    id,
    label,
  } = componentInstance.props

  componentInstance.localId = id

  if (isDefined(label) && isUndefined(id)) {
    componentInstance.localId = generateKey()
  }
}

/**
 * Handle input field events
 *
 * @param {ReactElement} componentInstance
 * @param {SyntheticEvent} event
 */
export function handleInputEvents(componentInstance, event) {
  const { props } = componentInstance

  switch (event.type) {

    case 'change': {
      invokeEventCallback('onChange', props, event)
      break
    }

    case 'blur': {
      invokeEventCallback('onBlur', props, event)
      break
    }

    case 'focus': {
      invokeEventCallback('onFocus', props, event)
      break
    }

    // this is a hack to allow autofill widgets that use keyup event
    // to change the values of text and password fields
    case 'keyup': {
      const {
        nativeEvent: {
          charCode,
          keyCode,
        },
        currentTarget: {
          tagName,
          type,
        },
      } = event

      if (tagName === 'INPUT' && (type === 'text' || type === 'password')
        && charCode === 0 && keyCode === 0) {
        invokeEventCallback('onChange', props, event)
      }
      invokeEventCallback('onKeyUp', props, event)
      break
    }
  }

  // if there's a custom value instead of a synthetic event
  // treat it as an onChange event
  if (!isPlainObject(event) || !event.type) {
    invokeEventCallback('onChange', props, event)
  }
}

/**
 * Call event callback by event name
 *
 * @param {string} eventName
 * @param {Object} props
 * @param {...any} args
 */
export function invokeEventCallback(eventName, props, ...args) {
  const {
    formProps = {},
  } = props

  if (isFunction(formProps[eventName])) {
    formProps[eventName](...args)
  }

  if (isFunction(props[eventName])) {
    props[eventName](...args)
  }
}

/**
 * If it's not an empty string, NaN,
 * empty Array of Object
 * @param {*} val
 * @return {boolean}
 */
export function hasValue(val) {
  return isDefined(val) &&
    ((typeof val === 'string' && val !== '') ||
    (typeof val === 'boolean') ||
    (typeof val === 'number' && !isNaN(val)) ||
    (Array.isArray(val) && val.length) ||
    (isPlainObject(val)))
}

/**
 * Compose class names for all the elements
 * @param {Object} props
 * @param {string} baseClassName
 * @return {Object}
 */
export function composeClassNames(props, baseClassName) {
  const {
    formProps = {},
    inputClassName,
    labelClassName,
    secondaryLabelClassName,
    groupClassName,
    noValidation,
    modifiers,
  } = props

  const {
    valid = true,
  } = formProps

  var groupFullClassName = composeClassName(
    `${baseClassName}__group`,
    !noValidation && !valid ? HAS_ERROR_CLASS_NAME : '',
    !Array.isArray(modifiers) && modifiers,
    groupClassName
  )

  if (Array.isArray(modifiers)) {
    groupFullClassName = composeClassName.apply(null,
      [groupFullClassName].concat(modifiers)
    )
  }

  const labelFullClassName = composeClassName(
    `${baseClassName}__label`,
    labelClassName
  )

  const secondaryLabelFullClassName = composeClassName(
    `${baseClassName}__secondary-label`,
    secondaryLabelClassName
  )

  const inputFullClassName = composeClassName(
    `${baseClassName}__input`,
    inputClassName
  )

  return {
    groupFullClassName,
    labelFullClassName,
    secondaryLabelFullClassName,
    inputFullClassName,
  }
}

export {
  mapCodelistToOptions,
}

/**
 * Handle rc-calendar disable dates
 * allowed before date
 * @param {moment} [date=now]
 * @return {function}
 */
export const disabledDateBefore = (date = momentNow()) => inputDate => {
  if (isUndefined(inputDate)) {
    return true
  }

  return inputDate.startOf('date').isBefore(date.startOf('date'))
}

/**
 * Handle rc-calendar disable dates
 * allowed after date
 * @param {moment} [date=now]
 * @return {function}
 */
export const disabledDateAfter = (date = momentNow()) => inputDate => {
  if (isUndefined(inputDate)) {
    return true
  }

  return inputDate.startOf('date').isAfter(date.startOf('date'))
}
