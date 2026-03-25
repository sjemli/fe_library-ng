import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'

import { setLocalId } from '@leveris/library-utils/inputUtils'
import { WIDTH_MODIFIER, MODIFIER } from '@leveris/library-common/constants/input'

import InputLayout from './InputLayout'
import InputElement from './InputElement'

const baseClassName = 'input'

/**
 * Text input component
 */
export class Input extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER;
  static MODIFIER = MODIFIER;

  static propTypes = {
    formProps: PropTypes.object,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    beforeAddon: PropTypes.node,
    afterAddon: PropTypes.node,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    maskProps: PropTypes.shape({
      mask: PropTypes.oneOfType([PropTypes.array, PropTypes.func]).isRequired,
    }),
    isPassword: PropTypes.bool,
  }

  static defaultProps = {
    formProps: {},
    label: undefined,
    secondaryLabel: undefined,
    beforeAddon: undefined,
    afterAddon: undefined,
    inputClassName: '',
    labelClassName: '',
    secondaryLabelClassName: '',
    groupClassName: '',
    validationClassName: '',
    noValidation: false,
    modifiers: '',
    maskProps: undefined,
    isPassword: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    this.inputRef = createRef()
  }

  /**
   * Returns input ref
   * @returns {HTMLElement}
   */
  getInputRef() {
    return this.inputRef.current.getInputRef()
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
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      modifiers,
      beforeAddon,
      afterAddon,
      isPassword,
      ...props
    } = this.props

    return (
      <InputLayout
        id={this.localId}
        baseClassName={baseClassName}
        formProps={formProps}
        label={label}
        secondaryLabel={secondaryLabel}
        validationClassName={validationClassName}
        noValidation={noValidation}
        labelClassName={labelClassName}
        secondaryLabelClassName={secondaryLabelClassName}
        groupClassName={groupClassName}
        modifiers={modifiers}
        beforeAddon={beforeAddon}
        afterAddon={afterAddon}
      >
        <InputElement
          id={this.localId}
          baseClassName={baseClassName}
          formProps={formProps}
          noValidation={noValidation}
          inputClassName={inputClassName}
          modifiers={modifiers}
          ref={this.inputRef}
          isPassword={isPassword}
          {...props}
        />
      </InputLayout>
    )
  }
}

export default Input
