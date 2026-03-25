import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'

const bem = createBem('lib-grid-graph-label')

/**
 * Label component
 */
export class Label extends Component {

  static propTypes = {
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
  }

  static defaultProps = {
    offsetX: 0,
    offsetY: 0,
    label: undefined,
    onClick: undefined,
  }

  /**
   * render
   * @returns {ReactElement}
   */
  render() {
    const {
      x,
      y,
      width,
      height,
    } = this.props

    return (
      <foreignObject
        x={x}
        y={y}
        height={height}
        width={width}
        className={bem()}
      >
        {this.props.children}
      </foreignObject>
    )
  }
}

export default Label
