import React, { Component } from 'react'

import { composeClassName } from '@leveris/library-utils/components'

const BLOCK_NAME = 'ldb-lib-page-sidebar'

/**
 * PageSidebar component
 * Is used in combination with Page, modificator 'hasSidebar'
 */
class PageSidebar extends Component {

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      children,
    } = this.props

    const classes = composeClassName(BLOCK_NAME, className)

    return (
      <div className={classes}>
        <div className={`${BLOCK_NAME}__content`}>
          {children}
        </div>
      </div>
    )
  }
}

export default PageSidebar
