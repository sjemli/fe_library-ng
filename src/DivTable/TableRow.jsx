import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
} from '../utils/components'
import { objectValues } from '../utils/object'

import { BLOCK_NAME, CELL_ALIGN, CELL_TYPE } from './constants'
import TableCell from './TableCell'

/**
 * Table row component
 */
export class TableRow extends Component {

  static propTypes = {
    data: PropTypes.arrayOf(
      PropTypes.shape({
        key: PropTypes.oneOfType([ PropTypes.string, PropTypes.number ]).isRequired,
        data: PropTypes.node,
        className: PropTypes.string,
        align: PropTypes.oneOf(objectValues(CELL_ALIGN)),
      })
    ).isRequired,
    cellType: PropTypes.oneOf(objectValues(CELL_TYPE)).isRequired,
    onClick: PropTypes.func,
    cellClassName: PropTypes.string,
  }

  static defaultProps = {
    data: undefined,
    cellType: undefined,
    onClick: undefined,
    cellClassName: '',
  }

  /**
   * Render table cells
   *
   * @param {Array.<Object>} data
   * @return {Array.<ReactElement>}
   */
  renderTableCells(data) {
    const {
      cellClassName,
      cellType,
    } = this.props

    return data.map(cell => {
      const {
        key,
        data,
        className,
        align,
      } = cell

      const classes = composeClassName(
        className,
        cellClassName
      )

      return (
        <TableCell
          key={key}
          data={data}
          align={align}
          cellType={cellType}
          className={classes}
        />
      )
    })
  }
  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      data,
      className,
      onClick,
    } = this.props

    const blockName = `${BLOCK_NAME}-row`
    const classes = composeClassName(
      blockName,
      onClick && `${blockName}_clickable`,
      className
    )

    return (
      <div
        className={classes}
        onClick={onClick}
      >
        {this.renderTableCells(data)}
      </div>
    )
  }
}

export default TableRow
