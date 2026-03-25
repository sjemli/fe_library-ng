import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import Input from '@leveris/library-input'
import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'
import { isDefined } from '@leveris/library-utils/common'
import { hasFocus } from '@leveris/library-utils/element'
import {
  setLocalId,
  handleInputEvents,
} from '@leveris/library-utils/inputUtils'
import CommonPropTypes from '@leveris/library-common/PropTypes'

const BASE_CLASS_NAME = 'inputs-number'
const MAX_NUMBER_PLACES = 15

/**
 * Number input component
 *
 * Other properties for use:
 * @see {BaseInput}
 *
 * @property {String} inputName
 * @property {String} symbol Currency symbol name, one of (GBP, USD, EUR)
 * @property {Number} fractionSize number of allowed digits after the decimal point
 * @property {ReactNode} ReactNode
 *
 * @module
 */
export class Number extends Component {
  static WIDTH_MODIFIER = Input.WIDTH_MODIFIER

  static MODIFIER = Input.MODIFIER

  static propTypes = {
    inputName: PropTypes.string,
    formProps: PropTypes.object,
    symbol: PropTypes.string,
    fractionSize: PropTypes.number,
    decimalPoint: PropTypes.string,
    positiveOnly: PropTypes.bool,
    integerOnly: PropTypes.bool,
    afterAddon: PropTypes.node,
    inputClassName: PropTypes.string,
    value: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    onChange: PropTypes.func,
    defaultValue: CommonPropTypes.stringOrNumber,
    initialValue: CommonPropTypes.stringOrNumber,
  }

  static defaultProps = {
    inputName: undefined,
    formProps: {},
    symbol: '',
    fractionSize: 2,
    decimalPoint: ',',
    positiveOnly: false,
    integerOnly: false,
    afterAddon: '',
    inputClassName: '',
    value: undefined,
    onChange: undefined,
    defaultValue: undefined,
    initialValue: undefined,
  }

  /**
   * Bind on change
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    const {
      initialValue,
      value,
      formProps: {
        initialValue: formInitalValue,
        value: formValue,
      } = {},
    } = this.props

    const initValue = isDefined(formInitalValue)
      ? formInitalValue
      : initialValue

    const val = isDefined(formValue)
      ? formValue
      : value

    this.state = {
      caretPosition: void 0,
      value: isDefined(initValue)
        ? this.getValue(String(initValue))
        : isDefined(val)
          ? this.getValue(String(val))
          : '',
    }

    this.handleInputEvents = bindFunction(this.handleInputEvents, this)
  }

  /**
   * Update caret position
   */
  componentDidUpdate() {
    const {
      caretPosition,
    } = this.state

    const inputRef = this.inputRef.getInputRef()

    if (hasFocus(inputRef) && isDefined(caretPosition)) {
      inputRef.setSelectionRange(caretPosition, caretPosition)
    }
  }

  /**
   * On change handler
   * @param {SyntheticEvent} event
   */
  handleInputEvents(event) {
    const {
      value,
      selectionStart,
    } = event.target

    if (!isDefined(value)) {
      return
    }

    const newValue = this.getValue(value)

    if (event.type === 'change') {
      handleInputEvents(this, newValue)
    } else {
      handleInputEvents(this, event)
    }

    this.setState({
      caretPosition: selectionStart,
    })

  }

  /**
   * Returns processed value
   * @param {string} value
   * @returns {string|Number}
   */
  getValue(value) {
    const {
      fractionSize,
      decimalPoint,
      positiveOnly,
      integerOnly,
    } = this.props

    let realValue = (
      isDefined(value) && typeof value === 'string'
        ? value.replace(decimalPoint, '.')
        : String(value)
    ).replace(/(^\.$)|([^0-9\.])/g, '')

    if (integerOnly) {
      realValue = realValue.replace('\.', '')
    }

    if (value.match(/^-/) && positiveOnly === false) {
      realValue = '-' + realValue
    }

    const hasFraction = realValue.match(/\./)

    if (hasFraction) {
      const [integer, fraction] = realValue.split('.')
      const newFraction = isDefined(fraction) ? fraction.slice(0, fractionSize) : ''

      realValue = `${integer}.${newFraction}`
    }

    return realValue.slice(
      0,
      MAX_NUMBER_PLACES - value.length > MAX_NUMBER_PLACES
        ? value.length
        : MAX_NUMBER_PLACES
    )
  }

  /**
   * Formats display value
   * @param {string} newValue
   * @param {boolean} hasFormProps
   * @returns {string}
   */
  formatDisplayValue(newValue, hasFormProps) {
    const {
      decimalPoint,
    } = this.props

    return isDefined(newValue)
      ? `${newValue}`.replace('.', decimalPoint)
      : hasFormProps
        ? ''
        : void 0
  }

  /**
   * Renders Number input
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps: {
        // eslint-disable-next-line no-unused-vars
        initialValue,
        ...formProps
      } = {},
      className,
      symbol,
      afterAddon,
      // eslint-disable-next-line no-unused-vars
      onChange,
      inputClassName,
      ...props
    } = this.props

    const hasFormProps = Object.keys(formProps).length !== 0

    const value = hasFormProps ? formProps.value : this.props.value

    const handlersProps = {
      value: this.formatDisplayValue(value),
      onChange: this.handleInputEvents,
      onBlur: this.handleInputEvents,
      onFocus: this.handleInputEvents,
    }

    const addtionalProps = hasFormProps
      ? {
        formProps: {
          ...formProps,
          ...handlersProps,
        },
      }
      : handlersProps

    const classes = composeClassName(
      BASE_CLASS_NAME,
      className,
    )

    const inputClasses = composeClassName(
      `${BASE_CLASS_NAME}__input`,
      symbol && `${BASE_CLASS_NAME}__input_has-symbol`,
      inputClassName,
    )

    return (
      <div className={classes}>
        <Input
          ref={ref => this.inputRef = ref}
          type="text"
          inputClassName={inputClasses}
          {...props}
          {...addtionalProps}
          afterAddon={(afterAddon || symbol) && (
            <Fragment>
              {symbol && (
                <span
                  key={`money-symbol-${this.localId}`}
                  className={`${BASE_CLASS_NAME}__symbol`}
                >
                  {symbol}
                </span>
              )}
              {afterAddon}
            </Fragment>
          )}
        />
      </div>
    )
  }

}

export default Number
