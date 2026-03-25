import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { isUndefined, isFunction } from '@leveris/library-utils/common'
import {
  composeClassName,
} from '@leveris/library-utils/components'
import {
  createBem,
} from '@leveris/library-utils/bem'
import { filterAProps } from '@leveris/library-utils/props'

import {
  MODIFIERS,
} from './constants'

const BLOCK_NAME = 'anchor'
const bem = createBem(BLOCK_NAME)

/**
 * Safe Anchor component
 *
 * @module
 */
export class Anchor extends PureComponent {

  static MODIFIERS = MODIFIERS

  static propTypes = {
    href: PropTypes.string,
    disabled: PropTypes.bool,
    onClick: PropTypes.func,
    children: PropTypes.any,
    modifiers: PropTypes.oneOfType([
      PropTypes.array,
      PropTypes.string,
    ]),
    anchorRef: PropTypes.oneOfType([
      PropTypes.func,
      PropTypes.object,
    ]),
  }

  static defaultProps = {
    href: undefined,
    disabled: false,
    onClick: undefined,
    children: '',
    modifiers: '',
    anchorRef: undefined,
  }

  /**
   * @constructor
   * @extends {React.Component}
   */
  constructor() {
    super(...arguments)

    this.handleOnClick = bindFunction(this.handleOnClick, this)
  }

  /**
   * Handles anchor onClick event
   *
   * @param {SyntheticEvent} event
   */
  handleOnClick(event) {
    const {
      href,
      disabled,
      onClick,
    } = this.props

    if (isUndefined(href) || disabled) {
      event.preventDefault()
    }

    if (disabled) {
      event.stopPropagation()
      return
    }

    if (isFunction(onClick)) {
      onClick(...arguments)
    }
  }

  /**
   * Render safe anchor component
   *
   * @override
   */
  render() {
    const {
      children,
      href,
      className,
      disabled,
      modifiers,
      anchorRef,
      ...props
    } = this.props

    const modifiersArray = Array.isArray(modifiers)
      ? modifiers
      : [modifiers]

    const classes = composeClassName(
      bem(null, [
        disabled && 'disabled',
        ...modifiersArray,
      ]),
      className
    )

    return (
      <a
        role={href && href !== '#' ? 'link' : 'button'}
        className={classes}
        href={href}
        {...filterAProps(props)}
        onClick={this.handleOnClick}
        ref={anchorRef}
      >
        {children}
      </a>
    )
  }

}

export default Anchor
