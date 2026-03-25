import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { RECTANGLE_SIZE } from '@leveris/library-grid-graph-icon'
import { createBem } from '@leveris/library-utils/bem'

import {
  COLOR_MODIFIERS,
  THICKNESS,
} from './constants'

const bem = createBem('lib-grid-graph-line-corner')

/**
 * Corner component
 */
export class Corner extends Component {

  static propTypes = {
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
    cellSize: PropTypes.number.isRequired,
    thickness: PropTypes.number,
    offsetX: PropTypes.number,
    offsetY: PropTypes.number,
    modifiers: PropTypes.arrayOf(Object.values(COLOR_MODIFIERS)),
  }

  static defaultProps = {
    offsetX: 0,
    offsetY: 0,
    label: undefined,
    thickness: THICKNESS,
    modifiers: [],
  }

  static Z_INDEX = 0
  static COLOR_MODIFIERS = COLOR_MODIFIERS

  /**
   * Render
   * @returns {ReactElement}
   */
  render() {
    const {
      x,
      y,
      cellSize,
      offsetX,
      offsetY,
      thickness,
      modifiers,
    } = this.props

    const halfCellSize = cellSize / 2

    const cornerX = x * cellSize + offsetX
    const cornerY = y * cellSize + offsetY

    const circleX = cornerX + halfCellSize
    const circleY = cornerY + (RECTANGLE_SIZE / 2)

    return (
      <circle
        cx={circleX}
        cy={circleY}
        r={thickness / 2}
        className={bem(null, modifiers)}
      />
    )
  }
}

export default Corner
