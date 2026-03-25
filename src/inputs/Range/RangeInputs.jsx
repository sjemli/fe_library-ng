import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import {
  isFunction,
  isDefined,
  isUndefined,
} from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import {
  setLocalId,
  handleInputEvents,
} from '@leveris/library-utils/inputUtils'
import { createBem } from '@leveris/library-utils/bem'

import {
  VALUE_KEYS,
  rangeFieldTypes,
  rangeFieldTypeMappings,
} from './constants'

const BLOCK_NAME = 'lib-range-inputs'
const bem = createBem(BLOCK_NAME)

/**
 * Range component
 */
export default class RangeInputs extends Component {

  static propTypes = {
    inputClassName: PropTypes.string,
    disabled: PropTypes.bool,
    formProps: PropTypes.object,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        disabled: PropTypes.bool,
        valueKey: PropTypes.string,
        fieldType: PropTypes.string,
      })
    ),
    onChange: PropTypes.func,
    onBlur: PropTypes.func,
    value: PropTypes.object,
    label: PropTypes.node,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
  }

  static defaultProps = {
    inputClassName: '',
    disabled: false,
    formProps: {},
    options: [],
    onChange: undefined,
    onBlur: undefined,
    value: undefined,
    label: undefined,
    modifiers: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    this.renderRangeInput = bindFunction(this.renderRangeInput, this)
    this.handleBlur = bindFunction(this.handleBlur, this)

    this.rangeRef = React.createRef()
  }

  /**
   * Handle range blur
   *
   * @param {*} event
   */
  handleBlur(event = {}) {
    const {
      onBlur,
    } = this.props

    if (!this.rangeRef.current.contains(event.relatedTarget)) {
      handleInputEvents(this, event)
      if (isFunction(onBlur)) {
        onBlur(event)
      }
    }
  }

  /**
   * Handle range changes
   *
   * @param {string} valueKey
   * @param {*} event
   */
  handleChange(valueKey, event = {}) {
    const {
      formProps: {
        value = {},
      } = {},
      onChange,
    } = this.props

    const isSyntheticEvent = isDefined(event.target)
    const inputValue = isSyntheticEvent
      ? event.target.value
      : event

    const newValue = {
      ...value,
      [valueKey]: inputValue,
    }

    handleInputEvents(this, newValue)
    if (isFunction(onChange)) {
      onChange(newValue)
    }
  }

  /**
   * Check if range field is valid
   *
   * @param {Object} formProps
   * @param {string} valueKey
   * @return {bool}
   */
  getFieldValid(formProps, valueKey) {
    const {
      error: {
        message: {
          valueKey: errorValueKey,
        } = {},
      } = {},
    } = formProps

    return (errorValueKey !== valueKey)
  }

  /**
   * Render range inputs
   *
   * @param {number} index
   * @returns {ReactElement}
   */
  renderRangeInput(index) {
    const {
      options = [],
      disabled,
      formProps,
      value,
      inputClassName,
      label, // eslint-disable-line no-unused-vars
      modifiers, // eslint-disable-line no-unused-vars
      ...props
    } = this.props

    const hasFormProps = Object.keys(formProps).length !== 0

    const rangeInput = options[index] || {}
    const {
      fieldType = rangeFieldTypes.input,
      valueKey = VALUE_KEYS[index],
      disabled: inputDisabled = false,
      ...rangeInputProps
    } = rangeInput

    const rangeValue = hasFormProps
      ? formProps.value
      : value
    const inputValue = isDefined(rangeValue)
      ? rangeValue[valueKey]
      : undefined
    const customProps = {
      value: inputValue,
      onChange: bindFunction(this.handleChange, this, valueKey),
      onBlur: this.handleBlur,
    }
    const fieldValid = this.getFieldValid(formProps, valueKey)
    const rangeInputClassName = composeClassName(
      bem(VALUE_KEYS[index]),
      inputClassName,
      rangeInputProps.inputClassName,
      !fieldValid && 'range-input-error'
    )

    const additionalProps = hasFormProps
      ? {
        formProps: {
          ...formProps,
          ...customProps,
          valid: fieldValid,
        },
      }
      : customProps
    const InputComponent = rangeFieldTypeMappings[fieldType]

    if (isUndefined(InputComponent)) {
      return
    }

    return (
      <InputComponent
        className={bem('input')}
        inputName={valueKey}
        disabled={disabled || inputDisabled}
        {...rangeInputProps}
        {...props}
        {...additionalProps}
        noValidation
        inputClassName={rangeInputClassName}
      />
    )
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    return (
      <div
        ref={this.rangeRef}
        className={bem()}
      >
        {this.renderRangeInput(0)}
        {this.renderRangeInput(1)}
      </div>
    )
  }
}
