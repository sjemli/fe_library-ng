import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ReactToggle from 'react-toggle'

import ValidationMessage from '@leveris/library-validation-message'

import {
  setLocalId,
  composeClassNames,
  hasValue,
} from '@leveris/library-utils/inputUtils'

import {
  MODIFIER,
} from '@leveris/library-common/constants/input'

import {
  isFunction,
  isDefined,
} from '@leveris/library-utils/common'
import {
  bindFunction,
} from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'

const DEFAULT_VALUE = false
const BASE_CLASS_NAME = 'toggle'
const bem = createBem(BASE_CLASS_NAME)

/**
 * Toggle input component (like checkbox)
 * @see https://github.com/aaronshaf/react-toggle
 */
export class Toggle extends Component {
  static MODIFIER = MODIFIER

  static propTypes = {
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    noValidation: PropTypes.bool,
    secondaryLabelClassName: PropTypes.string,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    inputName: PropTypes.string,
    disabled: PropTypes.bool,
    checkedLabel: PropTypes.node,
    uncheckedLabel: PropTypes.node,
    formProps: PropTypes.object,
    initialValue: PropTypes.bool,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    value: PropTypes.bool,
    onChange: PropTypes.func,
    onClick: PropTypes.func,
  }

  static defaultProps = {
    value: undefined,
    onChange: undefined,
    onClick: () => {},
    label: undefined,
    secondaryLabel: undefined,
    noValidation: false,
    secondaryLabelClassName: undefined,
    inputClassName: undefined,
    labelClassName: undefined,
    groupClassName: undefined,
    validationClassName: undefined,
    inputName: undefined,
    disabled: false,
    checkedLabel: undefined,
    uncheckedLabel: undefined,
    formProps: {},
    initialValue: false,
    modifiers: [],
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)
    setLocalId(this)

    this.handleChange = bindFunction(this.handleChange, this)
  }

  /**
   * Create random id if not given in props
   */
  componentDidMount() {
    const {
      initialValue,
      onChange,
      formProps = {},
      value,
    } = this.props

    if (!hasValue(initialValue) && isFunction(formProps.onChange)) {
      formProps.onChange(DEFAULT_VALUE)
    }

    if (!hasValue(value) && isFunction(onChange)) {
      onChange(DEFAULT_VALUE)
    }
  }

  /**
   * Handle change
   * @param {SyntheticEvent} event
   */
  handleChange(event) {
    const {
      formProps: {
        onChange: formPropsOnChange,
      } = {},
      onChange,
    } = this.props

    if (isFunction(formPropsOnChange)) {
      formPropsOnChange(event)
    }

    if (isFunction(onChange)) {
      onChange(event)
    }
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      inputName,
      disabled,
      checkedLabel,
      uncheckedLabel,
      initialValue,
      label,
      secondaryLabel,
      formProps = {},
      noValidation,
      validationClassName,
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      modifiers,
      value,
      onClick,
    } = this.props

    const classNamesProps = {
      formProps,
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      noValidation,
      modifiers,
    }

    const {
      value: formValue,
      error,
      requirement,
      valid = true,
      onFocus,
      onBlur,
    } = formProps

    const {
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, BASE_CLASS_NAME)

    const isControlled = Object.keys(formProps).length > 0 || isDefined(value)
    const controlledProps = isControlled
      ? {
        checked: isDefined(formValue)
          ? formValue
          : value,
      }
      : {}

    return (
      <div className={groupFullClassName} onClick={onClick}>
        {(label || secondaryLabel) &&
          <div className={bem('label-container')}>
            <label
              className={labelFullClassName}
              htmlFor={this.localId}
            >
              <span className={bem('requirement')}>
                {requirement}
              </span>
              {label}
            </label>

            <label className={secondaryLabelFullClassName}>
              {secondaryLabel}
            </label>
          </div>
        }

        <ReactToggle
          defaultChecked={initialValue}
          className={inputFullClassName}
          icons={{
            checked: checkedLabel,
            unchecked: uncheckedLabel,
          }}
          disabled={disabled}
          onChange={this.handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
          name={inputName}
          {...controlledProps}
        />

        <div className={bem('validation-container')}>
          {!noValidation &&
            <ValidationMessage
              show={!valid}
              error={error}
              className={validationClassName}
            />
          }
        </div>
      </div>
    )
  }
}

export default Toggle
