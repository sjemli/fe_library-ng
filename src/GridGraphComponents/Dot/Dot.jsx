import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import Label from '@leveris/library-grid-graph-label'
import { RECTANGLE_SIZE } from '@leveris/library-grid-graph-icon'
import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'

const bem = createBem('lib-grid-graph-dot')

const LABEL_TOP_MARGIN = 8

/**
 * Dot component
 */
export class Dot extends Component {

  static propTypes = {
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
    r: PropTypes.number,
    cellSize: PropTypes.number.isRequired,
    offsetX: PropTypes.number,
    offsetY: PropTypes.number,
    label: PropTypes.node,
    onClick: PropTypes.func,
  }

  static defaultProps = {
    offsetX: 0,
    offsetY: 0,
    label: undefined,
    onClick: undefined,
    r: 5,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleClick = bindFunction(this.handleClick, this)
  }

  /**
   * Handle click
   * @param {SyntheticEvent} e
   */
  handleClick(e) {
    e.preventDefault()

    const { onClick } = this.props

    if (isFunction(onClick)) {
      onClick()
    }
  }

  /**
   * Render
   * @returns {ReactElement}
   */
  renderMain() {
    const {
      x,
      y,
      cellSize,
      offsetX,
      offsetY,
      label,
      r,
    } = this.props

    const halfCellSize = cellSize / 2

    const cornerX = x * cellSize + offsetX
    const cornerY = y * cellSize + offsetY

    const circleX = cornerX + halfCellSize
    const circleY = cornerY + (RECTANGLE_SIZE / 2)

    return (
      <Fragment>
        <circle
          cx={circleX}
          cy={circleY}
          r={r + 2}
          className={bem('border-circle')}
        />
        <circle
          cx={circleX}
          cy={circleY}
          r={r}
          className={bem('inner-circle')}
        />
        <Label
          x={cornerX}
          y={cornerY + RECTANGLE_SIZE + LABEL_TOP_MARGIN}
          width={cellSize}
          height={cellSize - RECTANGLE_SIZE}
          className={bem('label')}
        >
          {label}
        </Label>
      </Fragment>
    )
  }

  /**
   * render
   * @returns {ReactElement}
   */
  render() {
    const {
      onClick,
    } = this.props

    return onClick
      ? (
        <a
          href="#"
          onClick={this.handleClick}
        >
          {this.renderMain()}
        </a>
      )
      : this.renderMain()
  }
}

export default Dot
