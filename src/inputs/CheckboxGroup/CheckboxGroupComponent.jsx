import React, { Component } from 'react'
import PropTypes from 'prop-types'

import Checkbox from '@leveris/library-checkbox'
import { bindFunction } from '@leveris/library-utils/errors'

/**
 * CheckboxGroupComponent component
 */
export default class CheckboxGroupComponent extends Component {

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
    className: PropTypes.string,
    disabled: PropTypes.bool,
    initialValue: PropTypes.array,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
  }

  static defaultProps = {
    formProps: {},
    disabled: false,
    initialValue: [],
    className: undefined,
    modifiers: undefined,
  }

  /**
   * Handle checkbox changes
   *
   * @param  {string} checkboxId
   * @param  {Object} event
   */
  handleChange(checkboxId, event) {
    const {
      formProps: {
        onChange,
        value = [],
      },
    } = this.props

    /* create clone - dont edit value directly because reference */
    const groupValue = [...value]
    const checked = event.target.checked
    const index = groupValue.indexOf(checkboxId)

    if (checked && index === -1) {
      groupValue.push(checkboxId)
    } else {
      groupValue.splice(index, 1)
    }

    onChange(groupValue)
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      options,
      className,
      modifiers,
      disabled,
      initialValue,
    } = this.props

    return (
      <div className={className}>
        {options.map(checkbox => {
          const defaultChecked = initialValue.indexOf(checkbox.id) !== -1
          return (
            <Checkbox
              key={checkbox.id}
              inputName={checkbox.id}
              inputClassName={checkbox.inputClassName}
              labelClassName={`checkboxgroup__checkbox ${checkbox.labelClassName}`}
              groupClassName={checkbox.groupClassName}
              validationClassName={checkbox.validationClassName}
              disabled={disabled || checkbox.disabled}
              label={checkbox.label}
              initialValue={defaultChecked}
              modifiers={modifiers}
              onChange={bindFunction(this.handleChange, this, checkbox.id)}
            />
          )
        })}
      </div>
    )
  }
}
