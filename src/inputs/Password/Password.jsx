import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { isPlainObject } from '@leveris/library-utils/object'
import { composeClassName } from '@leveris/library-utils/components'

import { WIDTH_MODIFIER, MODIFIER } from '@leveris/library-common/constants/input'

import Input from '@leveris/library-input'

const BLOCK_NAME = 'inputs-password'

/**
 * Password input component
 *
 * @module
 */
export class Password extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER
  static MODIFIER = MODIFIER

  static propTypes = {
    formProps: PropTypes.object,
    inputClassName: PropTypes.string,
    groupClassName: PropTypes.string,
  }

  static defaultProps = {
    formProps: {},
    inputClassName: '',
    groupClassName: '',
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = { readable: false }

    this.tooglePasswordVisibility = bindFunction(
      this.tooglePasswordVisibility,
      this
    )
    this.inputRef = createRef()
  }

  /**
   * Get fieldValue
   * @returns {string}
   */
  getValue() {
    return this.inputRef.current.getInputRef().value
  }

  /**
   * Sets input's value
   * @param {string} value
   */
  setValue(value) {
    this.inputRef.current.inputRef.current.inputRef.current.value = value
  }

  /**
   * Toggle password visibility
   */
  tooglePasswordVisibility() {
    const { readable } = this.state
    this.setState({ readable: !readable })
  }

  /**
   * Renders Money input
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps,
      inputClassName,
      groupClassName,
      ...props
    } = this.props

    const readable = this.state.readable

    const inputType = readable
      ? 'text'
      : 'password'

    const addonClassName = readable
      ? `${BLOCK_NAME}__button_hide`
      : `${BLOCK_NAME}__button_show`

    const classes = composeClassName(
      inputClassName,
      `${BLOCK_NAME}__input`,
    )

    const groupClasses = composeClassName(
      groupClassName,
      `${BLOCK_NAME}__group`,
    )

    if (isPlainObject(formProps)) {
      delete formProps.value
    }

    return (
      <Input
        type={inputType}
        formProps={formProps}
        autoCapitalize="none"
        autoCorrect="off"
        {...props}
        inputClassName={classes}
        groupClassName={groupClasses}
        afterAddon={(
          <div
            className={addonClassName}
            onClick={this.tooglePasswordVisibility}
          />
        )}
        ref={this.inputRef}
        isPassword
      />
    )
  }

}

export default Password
