import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'

import { isDefined, isFunction } from '@leveris/library-utils/common'

import Select from '@leveris/library-select'
import Money from '@leveris/library-money'

import { valuePropType } from './propTypes'

const BASE_CLASS_NAME = 'ldb-lib-money-model'

const AFTER_ADDON = 'afterAddon'
const BEFORE_ADDON = 'beforeAddon'

/**
 * Money model input component
 */
class MoneyModel extends Component {
  static WIDTH_MODIFIER = Money.WIDTH_MODIFIER

  static AFTER_ADDON = AFTER_ADDON
  static BEFORE_ADDON = BEFORE_ADDON

  static propTypes = {
    defaultCurrencyCode: PropTypes.string,
    currencyOptions: PropTypes.array,
    formProps: PropTypes.object,
    initialValue: valuePropType,
    value: valuePropType,
    onChange: PropTypes.func,
    modifiers: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
    inputClassName: PropTypes.string,
    addonPlacement: PropTypes.oneOf([AFTER_ADDON, BEFORE_ADDON]),
    onCurrencyChange: PropTypes.func,
    currencySelectProps: PropTypes.object,
  }

  static defaultProps = {
    defaultCurrencyCode: undefined,
    currencyOptions: undefined,
    formProps: {},
    initialValue: undefined,
    value: undefined,
    onChange: undefined,
    modifiers: '',
    inputClassName: '',
    addonPlacement: AFTER_ADDON,
    onCurrencyChange: undefined,
    currencySelectProps: {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    const {
      defaultCurrencyCode,
      currencySelectProps: {
        showNullOption,
      } = {},
      currencyOptions = [],
    } = this.props

    this.state = {
      currencyCode: defaultCurrencyCode || (!showNullOption && currencyOptions[0]) || undefined,
    }

    this.handleOnValueChange = this.handleOnValueChange.bind(this)
    this.handleOnCurrencyChange = this.handleOnCurrencyChange.bind(this)
  }

  /**
   * On change handler
   *
   * @param {SyntheticEvent} event
   */
  handleOnCurrencyChange(event) {
    const {
      target: {
        value,
      },
    } = event
    this.setCurrency(value)
  }

  /**
   * On change handler
   *
   * @param {*} newValue
   */
  handleOnValueChange(newValue) {
    this.updateInputValue(newValue)
  }

  /**
   * Sets currency
   *
   * @param {string} currencyCode
   */
  setCurrency(currencyCode) {
    const {
      formProps = {},
      value = formProps.value,
      onCurrencyChange,
    } = this.props

    const {
      amount,
    } = value || {}

    this.setState({ currencyCode }, () => {
      this.updateInputValue(amount, currencyCode)

      if (isFunction(onCurrencyChange)) {
        onCurrencyChange(currencyCode)
      }
    })
  }

  /**
   * Sets part of object representing value model
   *
   * @param {string|number?} amount
   * @param {string} currencyCode
   */
  updateInputValue(amount, currencyCode) {
    const {
      formProps = {},
      onChange,
    } = this.props

    const model = {
      amount: (isDefined(amount) && amount !== '') ? amount : undefined,
      currencyCode: currencyCode || formProps.value?.currencyCode || this.state.currencyCode,
    }

    if (isFunction(onChange)) {
      onChange(model)
    }

    if (isFunction(formProps.onChange)) {
      formProps.onChange(model)
    }
  }

  /**
   * Renderer
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      currencyOptions,
      formProps = {},
      formProps: {
        value: formPropsValue,
      },
      value = formPropsValue,
      className,
      inputClassName,
      modifiers,
      addonPlacement,
      // eslint-disable-next-line no-unused-vars
      onChange,
      initialValue: {
        amount: initialValueAmount,
      } = {},
      currencySelectProps = {},
      ...props
    } = this.props

    const {
      amount,
      currencyCode = this.state.currencyCode,
    } = value || {}

    const newFormProps = {
      ...formProps,
      onChange: this.handleOnValueChange,
      value: amount,
      initialValue: initialValueAmount,
    }

    const modifiersClasses = composeModifiersClassName(
      BASE_CLASS_NAME,
      modifiers,
    )

    const classes = composeClassName(
      BASE_CLASS_NAME,
      modifiersClasses,
      className,
    )

    const inputClasses = composeClassName(
      `${BASE_CLASS_NAME}__input`,
      inputClassName,
    )

    const addon = {}

    if (currencyOptions) {
      addon[addonPlacement] = (
        <Select
          {...currencySelectProps}
          groupClassName={`${BASE_CLASS_NAME}__currency-select`}
          inputClassName={`${BASE_CLASS_NAME}__currency-select-input`}
          value={currencyCode}
          onChange={this.handleOnCurrencyChange}
          options={
            currencyOptions.map(currency => ({
              value: currency,
              label: currency,
            }))
          }
        />
      )
    }

    return (
      <div className={classes}>
        <Money
          {...props}
          formProps={newFormProps}
          value={amount}
          inputClassName={inputClasses}
          currencyCode={currencyCode}
          {...addon}
        />
      </div>
    )
  }
}

export default MoneyModel
