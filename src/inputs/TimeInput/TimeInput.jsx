import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createTimeMask } from '@leveris/library-utils/masks'

import Input from '@leveris/library-input'

const BLOCK_NAME = 'lib-time-input'

/**
 * Time input component
 */
export default class TimeInput extends Component {
  static WIDTH_MODIFIER = Input.WIDTH_MODIFIER

  static MODIFIER = Input.MODIFIER

  static propTypes = {
    formProps: PropTypes.object,
    label: PropTypes.node,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    modifiers: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
    disabled: PropTypes.bool,
    withSeconds: PropTypes.bool,
  }

  static defaultProps = {
    formProps: {},
    label: undefined,
    inputClassName: '',
    labelClassName: '',
    groupClassName: '',
    validationClassName: '',
    noValidation: false,
    modifiers: '',
    disabled: false,
    withSeconds: false,
  }

  /**
    * @constructor
    */
  constructor() {
    super(...arguments)
    this.timeMaskProps = createTimeMask(false, this.props.withSeconds)
  }

  /**
    * Component render
    * @return {ReactElement}
    */
  render() {
    const {
      formProps,
      label,
      inputClassName,
      labelClassName,
      groupClassName,
      validationClassName,
      noValidation,
      modifiers,
      disabled,
      ...props
    } = this.props

    const inputClassNames = composeClassName(
      `${BLOCK_NAME}__input`,
      inputClassName
    )

    const labelClassNames = composeClassName(
      `${BLOCK_NAME}__label`,
      labelClassName
    )

    const groupClassNames = composeClassName(
      `${BLOCK_NAME}__group`,
      groupClassName
    )

    const validationClassNames = composeClassName(
      `${BLOCK_NAME}__validations`,
      validationClassName
    )

    return (
      <Input
        formProps={formProps}
        label={label}
        inputClassName={inputClassNames}
        labelClassName={labelClassNames}
        groupClassName={groupClassNames}
        validationClassName={validationClassNames}
        noValidation={noValidation}
        modifiers={modifiers}
        maskProps={this.timeMaskProps}
        disabled={disabled}
        {...props}
      />
    )
  }
}
