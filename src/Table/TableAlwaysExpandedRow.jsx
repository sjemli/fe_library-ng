import React, { Component } from 'react'
import PropTypes from 'prop-types'

import TableExpandedRowFn from './TableExpandedRowFn'

/**
 * Table always expanded row component
 */
export class TableAlwaysExpandedRow extends Component {

  static propTypes = {
    className: PropTypes.string,
    blockName: PropTypes.string,
    changable: PropTypes.bool,
    expandedRow: PropTypes.bool,
    renderExpandedRow: PropTypes.func,
    onClick: PropTypes.func,
    onExpandedClick: PropTypes.func,
    children: PropTypes.node,
  }

  static defaultProps = {
    blockName: 'table',
    changable: true,
    expandedRow: false,
    className: undefined,
    children: false,
    renderExpandedRow: () => false,
    onClick: undefined,
    onExpandedClick: undefined,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      // eslint-disable-next-line no-unused-vars
      expandedRow,
      // eslint-disable-next-line no-unused-vars
      onClick,
      ...props
    } = this.props

    return (
      <TableExpandedRowFn
        expandedRow
        onClick={undefined}
        {...props}
      />
    )
  }
}

export default TableAlwaysExpandedRow
