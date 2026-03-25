import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'

const BLOCK_NAME = 'pill'

/**
 * Pill component
 */
export class Pill extends PureComponent {
  static SIZE_MODIFIER = {
    S: 'size-s',
    M: 'size-m',
    L: 'size-l',
  }

  static COLOR_MODIFIER = {
    SUCCESS: 'color-success',
    WARNING: 'color-warning',
    ALERT: 'color-alert',
    PURPLE: 'color-purple',
    INDIGO: 'color-indigo',
    BLACK: 'color-black',
    CYAN: 'color-cyan',
    LIME: 'color-lime',
    GREY: 'color-grey',
    ORANGE: 'color-orange',
    DISABLED: 'color-disabled',
  }

  static MODIFIER = {
    ELLIPSIS: 'ellipsis',
  }

  static propTypes = {
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
  }

  static defaultProps = {
    modifiers: [],
  }

  /**
   * Render element
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      children,
      modifiers,
    } = this.props

    const classes = composeClassName(
      BLOCK_NAME,
      className,
      composeModifiersClassName(BLOCK_NAME, modifiers)
    )

    return (
      <div className={classes}>
        {children}
      </div>
    )
  }
}

export default Pill
