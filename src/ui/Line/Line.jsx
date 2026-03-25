import React, { PureComponent } from 'react'

import { composeClassName } from '@leveris/library-utils/components'

const BLOCK_NAME = 'ldb-lib-ui-line'

/**
 * Line component
 * Render <hr> line
 */
export class Line extends PureComponent {

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const { className } = this.props

    const classes = composeClassName(BLOCK_NAME, className)

    return (
      <hr className={classes} />
    )
  }
}

export default Line
