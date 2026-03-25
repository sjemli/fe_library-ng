import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '../utils/components'
import { objectValues } from '../utils/object'

import { BLOCK_NAME, SECTION_CELL_TYPE, SECTIONS } from './constants'
import TableRow from './TableRow'

/**
 * Table section component
 */
export class TableSection extends Component {

  static propTypes = {
    data: PropTypes.arrayOf(PropTypes.shape({
      key: PropTypes.oneOfType([ PropTypes.string, PropTypes.number ]).isRequired,
      data: PropTypes.array,
      className: PropTypes.string,
      onClick: PropTypes.func,
    })),
    sectionName: PropTypes.oneOf(objectValues(SECTIONS)),
    className: PropTypes.string,
    rowClassName: PropTypes.string,
    cellClassName: PropTypes.string,
  }

  static defaultProps = {
    data: undefined,
    sectionName: undefined,
    className: '',
    rowClassName: '',
    cellClassName: '',
  }

  /**
   * Render table rows
   *
   * @param {Array.<Object>} data
   * @return {Array.<ReactElement>}
   */
  renderTableRows(data) {
    const {
      rowClassName,
      cellClassName,
      sectionName,
    } = this.props

    return data.map(row => {
      const {
        key,
        className,
        data,
        onClick,
      } = row

      const classes = composeClassName(
        rowClassName,
        className,
      )

      return (
        <TableRow
          key={key}
          data={data}
          cellType={SECTION_CELL_TYPE[sectionName]}
          className={classes}
          cellClassName={cellClassName}
          onClick={onClick}
        />
      )
    })
  }

  /**
   * Renderer
   * @return {ReactNode}
   */
  render() {
    const {
      data,
      sectionName,
      className,
    } = this.props

    if (Array.isArray(data) === false || data.length === 0) {
      return false
    }

    const blockName = `${BLOCK_NAME}-section`
    const classes = composeClassName(
      blockName,
      className,
      composeModifiersClassName(blockName, sectionName)
    )

    return (
      <div className={classes}>
        {this.renderTableRows(data)}
      </div>
    )
  }
}

export default TableSection
