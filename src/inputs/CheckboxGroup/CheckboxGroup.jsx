import React, { Component } from 'react'
import PropTypes from 'prop-types'

import ValidationMessage from '@leveris/library-validation-message'
import { bindFunction } from '@leveris/library-utils/errors'
import {
  setLocalId,
  handleInputEvents,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'

import CheckboxGroupComponent from './CheckboxGroupComponent'

const BLOCK_NAME = 'checkboxgroup'

/**
 * CheckboxGroup component
 */
export default class CheckboxGroup extends Component {

  static propTypes = {
    options: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.element,
      ]),
      disabled: PropTypes.bool,
      inputClassName: PropTypes.string,
      labelClassName: PropTypes.string,
      groupClassName: PropTypes.string,
      validationClassName: PropTypes.string,
    })).isRequired,
    formProps: PropTypes.object,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    initialValue: PropTypes.array,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    disabled: PropTypes.bool,
    GroupComponent: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
  }

  static defaultProps = {
    disabled: false,
    formProps: {},
    label: '',
    secondaryLabel: undefined,
    inputClassName: undefined,
    labelClassName: undefined,
    secondaryLabelClassName: undefined,
    groupClassName: undefined,
    validationClassName: undefined,
    noValidation: false,
    initialValue: undefined,
    modifiers: undefined,
    GroupComponent: CheckboxGroupComponent,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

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
      secondaryLabel,
      validationClassName,
      noValidation,
      options,
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      modifiers,
      disabled,
      initialValue,
      GroupComponent,
    } = this.props

    const {
      error,
      valid = true,
    } = formProps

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
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, BLOCK_NAME)

    return (
      <div className={groupFullClassName}>
        {(label || secondaryLabel) &&
          <div className={`${BLOCK_NAME}__label-container`}>
            <label
              className={labelFullClassName}
              htmlFor={this.localId}
            >
              {label}
            </label>

            <label className={secondaryLabelFullClassName}>
              {secondaryLabel}
            </label>
          </div>
        }

        <GroupComponent
          formProps={formProps}
          options={options}
          className={inputFullClassName}
          modifiers={modifiers}
          disabled={disabled}
          initialValue={initialValue}
        />

        <div className={`${BLOCK_NAME}__validation-container`}>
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
