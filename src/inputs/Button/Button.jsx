import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'
import { Map } from 'immutable'

import { filterButtonProps } from '@leveris/library-utils/props'
import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'
import { isDefined } from '@leveris/library-utils/common'

import {
  BUTTON_OPTIONS,
  MODIFIERS,
} from './constants'

export const BLOCK_NAME = 'inputs__button'

/**
 * Button component
 */
export class Button extends Component {
  static BUTTON_OPTIONS = BUTTON_OPTIONS
  static MODIFIERS = MODIFIERS

  static propTypes = {
    type: PropTypes.oneOf([ 'button', 'submit', 'reset' ]),
    option: PropTypes.oneOf(Map(BUTTON_OPTIONS).toArray()),
    disabled: PropTypes.bool,
    enableOnFormDirty: PropTypes.bool,
    formStatusProps: PropTypes.object,
    submittingText: PropTypes.node,
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
  }

  static defaultProps = {
    type: 'button',
    option: BUTTON_OPTIONS.PRIMARY,
    onBlur: undefined,
    onClick: undefined,
    disabled: undefined,
    enableOnFormDirty: undefined,
    formStatusProps: {},
    submittingText: undefined,
    children: undefined,
    modifiers: undefined,
  }

  /**
   * @type {Element}
   */
  node = createRef()

  /**
   * Render button component by params
   *
   * @return {ReactElement}
   */
  render() {
    const {
      type,
      option,
      disabled,
      className,
      children,
      submittingText = this.props.children,
      formStatusProps = {},
      enableOnFormDirty = this.props.type === 'submit',
      modifiers,
      ...props
    } = this.props

    var isDisabled = false

    if (isDefined(disabled)) {
      isDisabled = disabled
    } else {
      if (enableOnFormDirty) {
        isDisabled = !formStatusProps.dirty
      }
      if (!isDisabled) {
        isDisabled = formStatusProps.submitting
      }
    }

    const isSubmitting = !!(formStatusProps.submitting && submittingText)

    const classes = composeClassName(
      BLOCK_NAME,
      `${BLOCK_NAME}_${option}`,
      isSubmitting && `${BLOCK_NAME}_submitting`,
      composeModifiersClassName(BLOCK_NAME, modifiers),
      className
    )

    const content = isSubmitting
      ? submittingText
      : children

    return (
      <button
        {...filterButtonProps(props)}
        type={type}
        className={classes}
        disabled={isDisabled}
        ref={this.node}
      >
        {content}
      </button>
    )
  }
}

export default Button
