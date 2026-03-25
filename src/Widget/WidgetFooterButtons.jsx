import React, { Component } from 'react'

const blockName = 'ldb-lib-widget__footer-buttons'
/**
 * Widget footer buttons component
 */
export class WidgetFooterButtons extends Component {

  /**
   * Render element
   *
   * @return {ReactElement}
   */
  render() {
    const {
      children,
    } = this.props

    return (
      <div className={blockName}>
        {children}
      </div>
    )
  }
}

export default WidgetFooterButtons
