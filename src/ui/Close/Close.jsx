import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'

const BASE_CLASS_NAME = 'library-close'

/**
 * Close button (X) component
 *
 * @module
 */
export class Close extends PureComponent {

  static TYPE_MODIFIER = {
    ROW: 'row-close',
  }

  static propTypes = {
    onClick: PropTypes.func,
    showCloseSymbol: PropTypes.bool,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
  }

  static defaultProps = {
    onClick: () => {},
    showCloseSymbol: false,
    modifiers: '',
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleClick = bindFunction(this.handleClick, this)
  }

  /**
   * Handle onClick event
   *
   * @param {SyntheticEvent} event
   */
  handleClick(event) {
    const {
      onClick,
    } = this.props

    if (isFunction(onClick)) {
      event.stopPropagation()
      onClick(...arguments)
    }
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      children,
      modifiers,
      showCloseSymbol,
      ...props
    } = this.props

    var classes = composeClassName(
      BASE_CLASS_NAME,
      !Array.isArray(modifiers) && modifiers,
      className
    )

    if (Array.isArray(modifiers)) {
      classes = composeClassName.apply(null,
        [classes].concat(modifiers)
      )
    }

    return (
      <button
        className={classes}
        {...props}
        onClick={this.handleClick}
        type="button"
      >
        {(!children || showCloseSymbol) && <span className={`${BASE_CLASS_NAME}__icon`} />}
        {children}
      </button>
    )
  }

}

export default Close
