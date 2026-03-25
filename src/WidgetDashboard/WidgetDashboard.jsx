import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'


/**
 * WidgetDashboard component
 */
export class WidgetDashboard extends Component {

  static propTypes = {
    blockName: PropTypes.string,
    className: PropTypes.string,
  };

  static defaultProps = {
    blockName: 'ldb-lib-widget-dashboard',
    className: undefined,
  };

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      blockName,
      className,
      children,
    } = this.props

    const mainClasses = composeClassName(
      blockName,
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

export default WidgetDashboard
