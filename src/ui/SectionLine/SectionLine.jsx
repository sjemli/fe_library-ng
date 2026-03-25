import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import Line from '@leveris/library-line'

const BLOCK_NAME = 'ldb-lib-ui-section-line'
const bem = createBem(BLOCK_NAME)

const MODIFIERS = {
  LIGHT: 'light',
}

/**
 * Section line component
 * Label line for naming section
 */
class SectionLine extends Component {

  static MODIFIERS = MODIFIERS

  static propTypes = {
    className: PropTypes.string,
    lineClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    modifiers: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.string),
      PropTypes.string,
    ]),
  }

  static defaultProps = {
    className: undefined,
    lineClassName: undefined,
    labelClassName: undefined,
    modifiers: undefined,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      children,
      className,
      modifiers,
      lineClassName,
      labelClassName,
    } = this.props

    const mods = typeof modifiers === 'string'
      ? [modifiers]
      : modifiers || []

    const classes = composeClassName(
      bem(null, [
        ...mods,
      ]),
      className,
    )

    const labelClasses = composeClassName(
      bem('label', [
        ...mods,
      ]),
      labelClassName,
    )

    const lineClasses = composeClassName(
      bem('line', [
        ...mods,
      ]),
      lineClassName,
    )

    return (
      <div className={classes}>
        <Line className={lineClasses} />
        <span className={labelClasses}>{children}</span>
      </div>
    )
  }
}

export default SectionLine
