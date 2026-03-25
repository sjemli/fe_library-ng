import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { createIbanMask } from '@leveris/library-utils/masks'
import { bindFunction } from '@leveris/library-utils/errors'
import {
  handleInputEvents,
} from '@leveris/library-utils/inputUtils'
import Input from '@leveris/library-input'

/**
 * IBAN input component
 */
export class Iban extends Component {
  static WIDTH_MODIFIER = Input.WIDTH_MODIFIER

  static MODIFIER = Input.MODIFIER

  static propTypes = {
    inputName: PropTypes.string,
    formProps: PropTypes.object,
    onChange: PropTypes.func,
  }

  static defaultProps = {
    inputName: undefined,
    formProps: {},
    onChange: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    const {
      formProps: {
        initialValue,
      } = {},
    } = this.props

    // initals value
    const initValue =  initialValue || this.props.initialValue || this.props.defaultValue || ''
    this.state = {
      displayValue: String(initValue).toUpperCase(),
    }
    this.ibanMaskProps = createIbanMask()
    this.handleOnChange = bindFunction(this.handleOnChange, this)
  }

  /**
   * On change handler
   *
   * @param {SyntheticEvent} event
   */
  handleOnChange(event) {
    const newValue = this.getValue(event)
    const unMasked = this.ibanMaskProps.unMask(newValue)

    if (event.type === 'change') {
      handleInputEvents(this, unMasked)
    } else {
      handleInputEvents(this, event)
    }

    this.setState({
      displayValue: newValue,
    })
  }

  /**
   * Get input value
   *
   * @param {SyntheticEvent} event
   * @return {string}
   */
  getValue(event) {
    const {
      target: {
        value = '',
      } = {},
    } = event

    return String(value).toUpperCase()
  }

  /**
   * Renders Money input
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps = {},
      ...props
    } = this.props

    const hasFormProps = Object.keys(formProps).length !== 0

    const handlersProps = {
      value: this.state.displayValue,
      onChange: this.handleOnChange,
      onBlur: this.handleOnChange,
      onFocus: this.handleOnChange,
    }

    const addtionalProps = hasFormProps
      ? {
        formProps: {
          ...formProps,
          ...handlersProps,
        },
      }
      : handlersProps

    return (
      <Input
        {...addtionalProps}
        {...props}
        maskProps={this.ibanMaskProps}
      />
    )
  }

}

export default Iban
