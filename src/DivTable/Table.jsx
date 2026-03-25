import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '../utils/components'

import TableSection from './TableSection'

import { BLOCK_NAME, SECTIONS } from './constants'


/**
 * Table component
 */
export class Table extends Component {
  static propTypes = {
    thead: PropTypes.func,
    tbody: PropTypes.func,
    tfoot: PropTypes.func,
    data: PropTypes.shape({
      header: PropTypes.arrayOf(PropTypes.object),
      body: PropTypes.arrayOf(PropTypes.object),
      footer: PropTypes.arrayOf(PropTypes.object),
    }),
    options: PropTypes.shape({
      tableClassName: PropTypes.string,
      theadClassName: PropTypes.string,
      theadRowClassName: PropTypes.string,
      theadCellClassName: PropTypes.string,
      tbodyClassName: PropTypes.string,
      tbodyRowClassName: PropTypes.string,
      tbodyCellClassName: PropTypes.string,
      tfootClassName: PropTypes.string,
      tfootRowClassName: PropTypes.string,
      tfootCellClassName: PropTypes.string,
    }),
    modifiers: PropTypes.oneOfType([ PropTypes.array, PropTypes.string ]),
  }

  static defaultProps = {
    thead: TableSection,
    tbody: TableSection,
    tfoot: TableSection,
    data: undefined,
    options: {},
    modifiers: '',
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      data,
      options,
      className,
      modifiers,
      thead: Thead,
      tbody: Tbody,
      tfoot: Tfoot,
    } = this.props

    const {
      tableClassName,
      theadClassName,
      theadRowClassName,
      theadCellClassName,
      tbodyClassName,
      tbodyRowClassName,
      tbodyCellClassName,
      tfootClassName,
      tfootRowClassName,
      tfootCellClassName,
    } = options

    const {
      header,
      body,
      footer,
    } = data

    const classes = composeClassName(
      BLOCK_NAME,
      className,
      tableClassName,
      composeModifiersClassName(BLOCK_NAME, modifiers)
    )

    return (
      <div className={classes}>
        <Thead
          data={header}
          sectionName={SECTIONS.THEAD}
          className={theadClassName}
          rowClassName={theadRowClassName}
          cellClassName={theadCellClassName}
        />

        <Tbody
          data={body}
          sectionName={SECTIONS.TBODY}
          className={tbodyClassName}
          rowClassName={tbodyRowClassName}
          cellClassName={tbodyCellClassName}
        />

        <Tfoot
          data={footer}
          sectionName={SECTIONS.TFOOT}
          className={tfootClassName}
          rowClassName={tfootRowClassName}
          cellClassName={tfootCellClassName}
        />
      </div>
    )
  }
}

export default Table
