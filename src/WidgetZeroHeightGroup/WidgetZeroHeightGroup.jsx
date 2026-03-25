import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'

const BLOCK_NAME = 'lib-widget-zero-height-group'

/**
 * WidgetZeroHeightGroup component
 *
 * @example
 * <WidgetZeroHeightGroup>
 *   <SomeWidget />
 *   <SomeWidget />
 * </WidgetZeroHeightGroup>
 */
export class WidgetZeroHeightGroup extends Component {

  static propTypes = {
    className: PropTypes.string,
  }

  static defaultProps = {
    className: undefined,
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      children,
    } = this.props

    const mainClasses = composeClassName(
      BLOCK_NAME,
      className,
    )

    return (
      <div
        className={mainClasses}
      >
        {children}
      </div>
    )
  }
}

export default WidgetZeroHeightGroup
