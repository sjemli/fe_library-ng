import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'
import InputMask from 'react-text-mask'

import { bindFunction } from '@leveris/library-utils/errors'
import { isDefined } from '@leveris/library-utils/common'
import { filterInputProps } from '@leveris/library-utils/props'
import {
  setLocalId,
  handleInputEvents,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'

import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'

/**
 * Input element components
 *
 * @see for maskProps.mask see https://github.com/text-mask/text-mask
 *
 */
class InputElement extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER

  static propTypes = {
    formProps: PropTypes.shape({
      value: PropTypes.any,
    }),
    noValidation: PropTypes.bool,
    inputClassName: PropTypes.string,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    baseClassName: PropTypes.string,
    maskProps: PropTypes.shape({
      mask: PropTypes.oneOfType([PropTypes.array, PropTypes.func]).isRequired,
    }),
    isPassword: PropTypes.bool,
    defaultValue: PropTypes.any,
    value: PropTypes.any,
  }

  static defaultProps = {
    formProps: {},
    noValidation: false,
    inputClassName: '',
    modifiers: '',
    baseClassName: 'input',
    maskProps: undefined,
    isPassword: false,
    defaultValue: undefined,
    value: undefined,
  }

  /**
   * @constructor
   *
   * @param {Object} props
   */
  constructor(props) {
    super(...arguments)

    setLocalId(this)

    this.state = {
      displayValue: props.formProps.value,
    }
    this.inputRef = createRef()
    this.handleInputEvents = bindFunction(this.handleInputEvents, this)
  }

  /**
   * On change handler
   * @param {SyntheticEvent} event
   */
  handleInputEvents(event) {
    const {
      isPassword,
    } = this.props

    if (isPassword && event.type === 'change') {
      // we want to be sure that the form knows if the field is dirty
      // but don't want to keep password value in the store
      const passwordValue = this.getInputRef().value
        ? 'Password_value'
        : ''

      handleInputEvents(this, passwordValue)

    } else {
      handleInputEvents(this, event)
    }
  }

  /**
   * Returns input ref
   * @returns {HTMLElement}
   */
  getInputRef() {
    if (this.props.maskProps) {
      return this.inputRef
    } else {
      return this.inputRef.current
    }
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {

    const {
      formProps = {},
      defaultValue: propsDefaultValue,
      noValidation,
      inputClassName,
      modifiers,
      baseClassName,
      maskProps,
      maskProps: {
        unMask, // eslint-disable-line no-unused-vars
        ...restMaskProps
      } = {},
      isPassword,
      value: propsValue,
      ...props
    } = this.props

    const hasFormProps = Object.keys(formProps).length
    const hasPropsValue = isDefined(propsValue)

    let value = void 0
    let defaultValue = void 0

    if (hasFormProps) {
      value = formProps.value || ''
      defaultValue = formProps.initialValue
    } else if (hasPropsValue) {
      value = propsValue
    }

    const classNamesProps = {
      formProps,
      inputClassName,
      noValidation,
      modifiers,
    }

    const {
      inputFullClassName,
    } = composeClassNames(classNamesProps, baseClassName)

    const filteredProps = filterInputProps(props)

    const inputProps = {
      type: 'text',
      className: inputFullClassName,
      id: this.localId,
      ref: this.inputRef,
      ...filteredProps,
      ...restMaskProps,
      onChange: this.handleInputEvents,
      onFocus: this.handleInputEvents,
      onBlur: this.handleInputEvents,
    }

    const Tag = maskProps ? InputMask : 'input'

    // When InputMask is used, we need to get the input element ref
    // and that's possible only using custom render function.
    // This render function received setRef function we need to call and set ref.
    // We store the ref to our inputRef, however InputMask doesn't support new ref interface
    // so we have to distinguish between masked and unmasked inputs.
    const maskInputProps = maskProps
      ? {
        render: (maskRef, props) => (
          <input ref={ref => { maskRef(ref); this.inputRef = ref}} {...props} />
        ),
      }
      : {}

    if (isPassword) {
      return (
        <Tag
          {...inputProps}
          {...maskInputProps}
        />
      )
    }

    return (
      <Tag
        {...inputProps}
        {...maskInputProps}
        value={value}
        defaultValue={defaultValue || propsDefaultValue}
      />
    )
  }
}

export default InputElement
