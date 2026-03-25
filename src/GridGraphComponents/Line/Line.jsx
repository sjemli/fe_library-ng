import React, { Fragment, Component } from 'react'
import PropTypes from 'prop-types'

import { RECTANGLE_SIZE } from '@leveris/library-grid-graph-icon'
import { createBem } from '@leveris/library-utils/bem'
import { range } from '@leveris/library-utils/common'

import {
  COLOR_MODIFIERS,
  THICKNESS,
} from './constants'

const bem = createBem('lib-grid-graph-line')

const ARROWS_COUNT = 4
const ARROW_WIDTH = 4

/**
 * Grid graph line component
 */
export class Line extends Component {
  static propTypes = {
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
    x2: PropTypes.number,
    y2: PropTypes.number,
    cellSize: PropTypes.number.isRequired,
    offsetX: PropTypes.number,
    offsetY: PropTypes.number,
    thickness: PropTypes.number,
    arrowsCount: PropTypes.number,
    arrowWidth: PropTypes.number,
    modifiers: PropTypes.arrayOf(Object.values(COLOR_MODIFIERS)),
  }

  static defaultProps = {
    x2: undefined,
    y2: undefined,
    offsetX: 0,
    offsetY: 0,
    thickness: THICKNESS,
    arrowsCount: ARROWS_COUNT,
    arrowWidth: ARROW_WIDTH,
    modifiers: [],
  }

  static Z_INDEX = 10
  static COLOR_MODIFIERS = COLOR_MODIFIERS

  /**
   * Renders component
   * @returns {ReactElement}
   */
  render() {
    const {
      x,
      y,
      x2,
      y2,
      cellSize,
      offsetX,
      offsetY,
      thickness,
      arrowsCount,
      arrowWidth,
      modifiers = [],
    } = this.props

    const isHorizontal = y === y2
    const arrowsCountTotal = (((
      isHorizontal
        ? x2 - x
        : y2 - y
    ) - 1) || 1) * arrowsCount

    // Rectangle sice is a size of a border of an icon and the line is places in the middle
    // of the rectangle not a cell. Cell contains alos a label.
    const lineOffset = RECTANGLE_SIZE / 2

    // top left corder of the cell for this component
    const cornerX = x * cellSize + offsetX
    const cornerY = y * cellSize + offsetY

    // the line ends in the middle of the icon  (top corner + half the size of the cell)
    const finalX1 = cornerX + cellSize / 2

    // when line is horizontal, the another point is at the middle of the cell
    const finalX2 = isHorizontal
      ? x2 * cellSize + offsetX - cellSize / 2
      : finalX1

    const finalY1 =  cornerY + lineOffset

    const finalY2 = isHorizontal
      ? finalY1
      : y2 * cellSize + offsetY

    // for horizontal line the width is x1 - x2 (difference of two points)
    // for vertical line the width is thickness of the line
    const width = isHorizontal
      ? finalX2 - finalX1
      : thickness

    // for height it's same as for width only the x/y are inverted
    const height = isHorizontal
      ? thickness
      : finalY2 - finalY1

    // this is the background rectangle and is offseted by half the thickness
    const rectX = isHorizontal
      ? finalX1
      : finalX1 - thickness / 2

    const rectY = isHorizontal
      ? finalY1 - thickness / 2
      : finalY1

    return (
      <Fragment>
        <rect
          x={rectX}
          y={rectY}
          width={width}
          height={height}
          className={bem('rect', modifiers)}
        />
        {range(0, arrowsCountTotal).map(i => {
          const gap = isHorizontal
            ? width / arrowsCountTotal
            : height / arrowsCountTotal

          const arrowHorizontalX1 = rectX + (i + 1) * gap
          const arrowHorizontalX2 = arrowHorizontalX1 + arrowWidth
          const arrowHorizontalMiddleY = rectY + height / 2

          const arrowVerticalY1 = rectY + (i + 1) * gap
          const arrowVerticalY2 = arrowVerticalY1 - arrowWidth

          return (
            <Fragment
              key={`rect-${i}`}
            >
              <line
                x1={isHorizontal
                  ? arrowHorizontalX1
                  : rectX
                }
                y1={isHorizontal
                  ? rectY
                  : arrowVerticalY1
                }
                x2={isHorizontal
                  ? arrowHorizontalX2
                  : rectX + width / 2
                }
                y2={isHorizontal
                  ? arrowHorizontalMiddleY
                  : arrowVerticalY2
                }
                className={bem('arrow', [...modifiers, isHorizontal ? 'top' : 'left'])}
              />
              <line
                x1={isHorizontal
                  ? arrowHorizontalX1
                  : rectX + width / 2
                }
                y1={isHorizontal
                  ? rectY + height
                  : arrowVerticalY2
                }
                x2={isHorizontal
                  ? arrowHorizontalX2
                  : rectX + width
                }
                y2={isHorizontal
                  ? arrowHorizontalMiddleY
                  : arrowVerticalY1
                }
                className={bem('arrow', [...modifiers, isHorizontal ? 'bottom' : 'right'])}
              />
            </Fragment>
          )
        })}
      </Fragment>
    )
  }
}

export default Line
