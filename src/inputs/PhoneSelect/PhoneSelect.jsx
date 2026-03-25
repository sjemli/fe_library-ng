import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { isDefined, isFunction } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'

import Select from '@leveris/library-select'
import Input from '@leveris/library-input'

const getClasses = createBem('ldb-lib-phone-select')

/**
 * PhoneSelect input component
 */
class PhoneSelect extends Component {
  static WIDTH_MODIFIER = Input.WIDTH_MODIFIER

  static propTypes = {
    defaultPrefix: PropTypes.string,
    prefixOptions: PropTypes.array,
    formProps: PropTypes.object,
    value: PropTypes.object,
    onChange: PropTypes.func,
    modifiers: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
    inputClassName: PropTypes.string,
  }

  static defaultProps = {
    defaultPrefix: '',
    prefixOptions: undefined,
    formProps: {},
    value: undefined,
    onChange: undefined,
    modifiers: '',
    inputClassName: '',
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = {
      prefix: this.props.defaultPrefix,
    }

    this.handleOnNumberChange = bindFunction(this.handleOnNumberChange, this)
    this.handleOnPrefixChange = bindFunction(this.handleOnPrefixChange, this)
  }

  /**
   * Preset prefix from select if none is provided
   */
  componentDidMount() {
    const {
      prefixOptions,
      defaultPrefix,
      formProps = {},
    } = this.props

    const {
      value = {},
    } = formProps

    if (!value.prefix) {
      if (prefixOptions && Array.isArray(prefixOptions)) {
        this.setPrefix(prefixOptions[0])
      } else if (defaultPrefix) {
        this.setPrefix(defaultPrefix)
      }
    }
  }

  /**
   * On change handler
   * @param {SyntheticEvent} event
   */
  handleOnPrefixChange(event) {
    const {
      prefixOptions,
    } = this.props

    const prefixOption = prefixOptions.find(opt => opt.value === event.target.value)
    this.setPrefix(prefixOption)
  }

  /**
   * On change handler
   * @param {SyntheticEvent} event
   */
  handleOnNumberChange(event) {
    this.updateInputValue(event.target.value)
  }

  /**
   * Set prefix
   * @param {string} prefix
   */
  setPrefix(prefix) {
    const {
      formProps = {},
      value = formProps.value,
    } = this.props

    const {
      phoneNumber,
    } = value || {}

    this.setState({ prefix }, () => {
      if (isDefined(phoneNumber) && phoneNumber !== '') {
        this.updateInputValue(phoneNumber)
      }
    })
  }

  /**
   * set part of object representing value model
   * @param {string} phoneNumber
   */
  updateInputValue(phoneNumber) {
    const {
      formProps = {},
      onChange,
    } = this.props

    const {
      prefix,
    } = this.state

    const model = isDefined(phoneNumber) && phoneNumber !== ''
      ? {
        phoneNumber,
        prefix,
      }
      : undefined

    if (isFunction(onChange)) {
      onChange(model)
    }

    if (isFunction(formProps.onChange)) {
      formProps.onChange(model)
    }
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      prefixOptions,
      formProps = {},
      value = formProps.value,
      className,
      inputClassName,
      modifiers,
      ...props
    } = this.props

    const {
      phoneNumber,
      prefix = this.state.prefix,
    } = value || {}

    const newFormProps = {
      ...formProps,
      onChange: undefined,
      value: undefined,
    }

    const classes = composeClassName(
      getClasses(undefined, modifiers),
      className
    )

    const inputClasses = composeClassName(
      getClasses('input'),
      inputClassName,
    )

    return (
      <div className={classes}>
        <Input
          {...props}
          formProps={newFormProps}
          value={phoneNumber}
          inputClassName={inputClasses}
          onChange={this.handleOnNumberChange}
          beforeAddon={
            <Select
              groupClassName={getClasses('prefix-select')}
              value={prefix && prefix.value}
              onChange={this.handleOnPrefixChange}
              options={prefixOptions}
            />
          }
        />
      </div>
    )
  }
}

export default PhoneSelect
