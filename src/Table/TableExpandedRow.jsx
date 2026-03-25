import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import TableRow from './TableRow'
import TableCell from './TableCell'

/**
 * Table extend row component
 */
export class TableExpandedRow extends Component {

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
    onClick: () => {},
    onExpandedClick: () => {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)
    this.handleTableRowClick = bindFunction(this.handleTableRowClick, this)
  }

  /**
   * Should component update
   * @param {Object} nextProps
   * @return {boolean}
   */
  shouldComponentUpdate(nextProps) {
    return nextProps.changable
  }

  /**
   * Handle table row click
   */
  handleTableRowClick() {
    const {
      onExpandedClick,
      onClick,
    } = this.props

    onExpandedClick()
    onClick()
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      blockName,
      expandedRow,
      children,
      renderExpandedRow,
      className,
      ...props
    } = this.props
    const bem = createBem(`${blockName}-expanded`)
    const baseBem = createBem(`${blockName}__tr`)
    const classes = composeClassName(
      baseBem(undefined, [ expandedRow && 'opened' ]),
      className,
    )

    return (
      <Fragment>
        <TableRow
          {...props}
          blockName={blockName}
          className={classes}
          onClick={this.handleTableRowClick}
        >
          {children}
        </TableRow>
        {expandedRow && (
          <TableRow
            blockName={blockName}
            className={bem()}
          >
            <TableCell
              expanded
              blockName={blockName}
              className={bem('cell')}
              colSpan={children.length}
            >
              <div className={bem('detail')}>
                {renderExpandedRow()}
              </div>
            </TableCell>
          </TableRow>
        )}
      </Fragment>
    )
  }
}

export default TableExpandedRow
