import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { isUndefined } from '@leveris/library-utils/common'

import { dataItemPropType } from './propTypes'

const BLOCK_NAME = 'lib-grid-graph-viewer'
const DEFAULT_Z_INDEX = 1000

/**
 * Grid graph viewer
 */
export class GridGraphViewer extends Component {

  static propTypes = {
    data: PropTypes.arrayOf(dataItemPropType).isRequired,
    cellSize: PropTypes.number,
    padding: PropTypes.number,
  }

  static defaultProps = {
    cellSize: 128,
    padding: 24,
  }

  /**
   * Renders
   * @returns {ReactElement}
   */
  render() {
    const {
      data,
      cellSize,
      padding,
      className,
    } = this.props

    const filteredData = data
      .filter(Boolean)
      .sort((a, b) => {
        // this is for some components to be placed under other, e.g. lines under icons
        // otherwise it uses the order in which data were generated
        if (a.component && b.component) {
          const aZIndex = isUndefined(a.component.Z_INDEX)
            ? DEFAULT_Z_INDEX
            : a.component.Z_INDEX

          const bZIndex = isUndefined(b.component.Z_INDEX)
            ? DEFAULT_Z_INDEX
            : b.component.Z_INDEX

          return aZIndex - bZIndex
        }

        return 0
      })

    const xs = filteredData.map(item => (item.position || {}).x)
    const ys = filteredData.map(item => (item.position || {}).y)

    const maxX = Math.max(...xs) + 1
    const maxY = Math.max(...ys) + 1

    const width = maxX * cellSize + padding * 2
    const height = maxY * cellSize + padding * 2

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        className={composeClassName(BLOCK_NAME, className)}
      >
        {filteredData
          .map(item => {
            const {
              position: { x, y } = {},
              component: Comp,
              props = {},
            } = item

            const key = `x-${x}-y-${y}-${Comp}`

            return (
              <Comp
                key={key}
                x={x}
                y={y}
                offsetX={padding}
                offsetY={padding}
                cellSize={cellSize}
                {...props}
              />
            )
          })
        }
      </svg>
    )
  }
}

export default GridGraphViewer
