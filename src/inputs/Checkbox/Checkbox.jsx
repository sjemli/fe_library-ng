import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { isDefined } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import { filterInputProps } from '@leveris/library-utils/props'

import {
  hasValue,
  setLocalId,
  handleInputEvents,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'
import ValidationMessage from '@leveris/library-validation-message'

const baseClassName = 'checkbox'

/**
 * Basic checkbox component
 */
export default class Checkbox extends Component {

  static propTypes = {
    formProps: PropTypes.object,
    label: PropTypes.node,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    labelContainerClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    validationContainerClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    initialValue: PropTypes.bool,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    checked: PropTypes.bool,
  }

  static defaultProps = {
    formProps: {},
    label: '',
    inputClassName: '',
    labelClassName: '',
    labelContainerClassName: '',
    groupClassName: '',
    validationClassName: '',
    validationContainerClassName: '',
    noValidation: false,
    initialValue: undefined,
    modifiers: '',
    checked: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    this.node = null
    this.handleInputEvents = bindFunction(handleInputEvents, this, this)
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps = {},
      label,
      validationClassName,
      noValidation,
      inputClassName,
      labelClassName,
      labelContainerClassName,
      groupClassName,
      validationContainerClassName,
      modifiers,
      checked,
      ...props
    } = this.props

    const isControlled = Object.keys(formProps).length > 0 || isDefined(checked)

    const {
      value,
      error,
      valid = true,
    } = formProps

    const fieldValue = hasValue(value)
      ? value
      : false

    const isChecked = isDefined(checked)
      ? checked
      : fieldValue

    const classNamesProps = {
      formProps,
      inputClassName,
      labelClassName,
      groupClassName,
      noValidation,
      modifiers,
    }

    const {
      groupFullClassName,
      labelFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, baseClassName)

    const filteredProps = filterInputProps(props)

    const validationContainerClasses = composeClassName(
      `${baseClassName}__validation-container`,
      validationContainerClassName,
    )

    const labelContainerClasses = composeClassName(
      `${baseClassName}__label-container`,
      labelContainerClassName
    )

    return (
      <div className={groupFullClassName}>
        <div className={labelContainerClasses}>

          {isControlled &&
            <input
              {...filteredProps}
              checked={isChecked}
              type="checkbox"
              className={inputFullClassName}
              onChange={this.handleInputEvents}
              onFocus={this.handleInputEvents}
              onBlur={this.handleInputEvents}
              value={fieldValue}
              id={this.localId}
              ref={node => this.node = node}
            />
          }

          {!isControlled &&
            <input
              {...filteredProps}
              defaultChecked={props.initialValue}
              type="checkbox"
              className={inputFullClassName}
              onChange={this.handleInputEvents}
              onFocus={this.handleInputEvents}
              onBlur={this.handleInputEvents}
              value={fieldValue}
              id={this.localId}
              ref={node => this.node = node}
            />
          }

          <label
            className={labelFullClassName}
            htmlFor={this.localId}
          >
            {label}
          </label>

        </div>

        <div className={validationContainerClasses}>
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
