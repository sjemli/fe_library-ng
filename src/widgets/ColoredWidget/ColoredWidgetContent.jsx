import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'lib-colored-widget-content'
const bem = createBem(BLOCK_NAME)

/**
 * Colored widget content
 */
class ColoredWidgetContent extends Component {

  static propTypes = {
    topContent: PropTypes.node,
    emptyContent: PropTypes.node,
  }

  static defaultProps = {
    topContent: undefined,
    emptyContent: undefined,
  }

  /**
   * Render widget content
   * @returns {ReactElement}
   */
  renderContent() {
    const {
      topContent,
      children,
    } = this.props

    return (
      <Fragment>
        <div className={bem('top-container')}>
          {topContent}
        </div>
        <div className={bem('bottom-container')}>
          {children}
        </div>
      </Fragment>
    )
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    return (
      <div className={bem()}>
        {this.props.emptyContent || this.renderContent()}
      </div>
    )
  }
}

export default ColoredWidgetContent
