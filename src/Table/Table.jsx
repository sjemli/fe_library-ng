import React, { Component } from 'react'
import PropTypes from 'prop-types'

import Icon from '@leveris/library-icon'
import Button from '@leveris/library-button'
import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'
import {
  isPlainObject,
  objectValues,
} from '@leveris/library-utils/object'
import { isDefined, isUndefined, isFunction } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import CommonPropTypes from '@leveris/library-common/PropTypes'

import TableSection from './TableSection'
import TableRow from './TableRow'
import TableCell from './TableCell'
import {
  ALIGN_TYPE,
  COLUMN_TYPE_CONFIG,
  COLUMN_TYPES,
  COLUMN_WIDTH,
  SECTION_TYPE,
} from './constants'
import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'lib-table'
const bem = createBem(BLOCK_NAME)

const TableRowPropTypes = PropTypes.arrayOf(
  PropTypes.shape({
    key: PropTypes.string.isRequired,
    onClick: PropTypes.func,
    className: PropTypes.string,
    component: CommonPropTypes.component,
    data: PropTypes.arrayOf(
      PropTypes.shape({
        key: PropTypes.string.isRequired,
        className: PropTypes.string,
        data: PropTypes.node,
        changable: PropTypes.bool,
        responsive: PropTypes.bool,
        type: PropTypes.oneOf(objectValues(COLUMN_TYPES)),
        align: PropTypes.oneOf(objectValues(ALIGN_TYPE)),
      })
    ).isRequired,
  })
)

/**
 * Table component
 *
 *  @property {boolean} showExpandedToggle - shows toggle button on the end of every expandable row
 *
 * @example data
 * header: [{
 *   key: '',
 *   data: [
 *     {
 *       key: 'status',
 *       data: 'Status',
 *       type: COLUMN_TYPES.TEXT // optional
 *     },
 *     {
 *       key: 'name',
 *       data: 'Name'
 *     },
 *     {
 *       key: 'email',
 *       data: 'Email'
 *     },
 *   ]
 * }],
 * body: [
 *   {
 *     key: 'john',
 *     onClick: clickHandler,
 *     data: [
 *       {
 *         key: 'status',
 *         data: 'Active'
 *       },
 *       {
 *         key: 'name',
 *         data: 'John Doe'
 *       },
 *       {
 *         key: 'email',
 *         data: 'johndoe@leveris.com'
 *       },
 *     ]
 *   },
 *   {
 *     key: 'jane',
 *     data: [
 *       {
 *         key: 'status',
 *         data: 'Active'
 *         align: ALIGN_TYPE.RIGHT // optional
 *       },
 *       {
 *         key: 'name',
 *         data: 'Jane Doe'
 *       },
 *       {
 *         key: 'email',
 *         data: 'janedoe@leveris.com'
 *       },
 *     ]
 *   },
 * ]
 */
export class Table extends Component {

  /**
   * Modifier that disables responsive table layout
   * @type {String}
   */
  static NOT_RESPONSIBLE = 'not-responsive'
  static SCROLLABLE = 'scrollable'
  static ALIGN = ALIGN_TYPE
  static COLUMN_TYPES = COLUMN_TYPES
  static COLUMN_WIDTH = COLUMN_WIDTH

  static propTypes = {
    data: PropTypes.shape({
      header: TableRowPropTypes,
      body: TableRowPropTypes,
      foot: TableRowPropTypes,
    }),
    className: PropTypes.string,
    options: PropTypes.shape({
      tableClassName: PropTypes.string,
      theadClassName: PropTypes.string,
      tbodyClassName: PropTypes.string,
      tfootClassName: PropTypes.string,
    }),
    callbacks: PropTypes.object,
    singleExpandedDetailOnly: PropTypes.bool,
    modifiers: PropTypes.arrayOf(PropTypes.string),
    thead: PropTypes.node,
    tbody: PropTypes.node,
    tfoot: PropTypes.node,
    showExpandedToggle: PropTypes.bool,
  }

  static defaultProps = {
    data: {},
    options: {},
    callbacks: {},
    className: undefined,
    modifiers: [],
    singleExpandedDetailOnly: false,
    thead: false,
    tbody: false,
    tfoot: false,
    showExpandedToggle: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = {
      expandedRow: {},
    }
  }

  /**
   * Handle extend click
   * @param {string} key
   */
  handleExpandedClick(key) {
    const {
      singleExpandedDetailOnly,
    } = this.props
    const {
      expandedRow,
    } = this.state

    if (singleExpandedDetailOnly) {
      this.setState({
        expandedRow: {
          [key]: !expandedRow[key],
        },
      })
      return
    }

    expandedRow[key] = !expandedRow[key]
    this.setState({
      expandedRow,
    })
  }

  /**
   * Get cell align
   * @param {Object} cell
   * @param {string} [columnType]
   * @returns {string}
   */
  getCellAlign(cell, columnType) {
    if (isDefined(cell.align)) {
      return cell.align
    }

    const type = columnType || COLUMN_TYPES.TEXT
    return (COLUMN_TYPE_CONFIG[type] || COLUMN_TYPE_CONFIG[COLUMN_TYPES.TEXT]).align
  }

  /**
   * Render table cells
   * @param {Array} data
   * @param {string} sectionName
   * @param {boolean} showRowToggle
   * @param {string} key
   * @return {Array.<ReactElement>}
   */
  renderTableCell(data, sectionName, showRowToggle, key) {
    if (!Array.isArray(data)) {
      return false
    }

    // if `showExpandedToggle` prop is set to true,
    // toggle button is displayed on the end of every expandable row
    // and if row is not expandable then empty cell is displayed
    const updatedData = this.props.showExpandedToggle
      ? [...data, {
        align: ALIGN_TYPE.RIGHT,
        width: COLUMN_WIDTH.MIN_XS,
        data: showRowToggle
          ? (
            <Button
              option={Button.BUTTON_OPTIONS.LINK}
              onClick={bindFunction(this.handleExpandedClick, this, key)}
              modifiers={Button.MODIFIERS.TABLE_ACTION_BUTTON}
              className={bem('toggle')}
            >
              <Icon
                icon={Icon.ICONS.ARROW_DOWN_BLUE}
                modifiers={[ Icon.MODIFIERS.BUTTON ]}
              />
            </Button>
          )
          : false,
      }]
      : data

    const {
      data: {
        header,
      } = {},
      options: {
        [`${sectionName}CellClassName`]: baseClassName,
      } = {},
      modifiers,
    } = this.props

    return updatedData.map((tableCell, i) => {
      const {
        data: content,
        className,
        key,
        width,
        responsive = modifiers.indexOf(Table.NOT_RESPONSIBLE) === -1,
        ...cellProps
      } = tableCell
      const headerRow = Array.isArray(header) && header[0]
      const headerRowData = isPlainObject(headerRow) && Array.isArray(headerRow.data)
        ? headerRow.data
        : []
      const headerCellData = headerRowData[i] || {}
      const classes = composeClassName(
        baseClassName,
        className
      )

      return (
        <TableCell
          {...cellProps}
          key={key}
          align={this.getCellAlign(cellProps, headerCellData.type)}
          header={headerCellData.data}
          blockName={BLOCK_NAME}
          className={classes}
          sectionType={sectionName}
          width={width}
          responsive={responsive}
        >
          {content}
        </TableCell>
      )
    })
  }

  /**
   * Render table rows
   * @param {Array} data
   * @param {string} sectionName
   * @return {Array.<ReactElement>}
   */
  renderTableRow(data, sectionName) {
    if (!Array.isArray(data)) {
      return false
    }

    const {
      options: {
        [`${sectionName}RowClassName`]: baseClassName,
      } = {},
      showExpandedToggle,
    } = this.props
    const {
      expandedRow,
    } = this.state

    return data.map(tableRow => {
      const {
        data,
        component: TableRowComponent = TableRow,
        className,
        onClick,
        key,
        changable = false,
        renderExpandedRow,
        expandedRowProps,
        ...rowProps
      } = tableRow

      const classes = composeClassName(
        baseClassName,
        className
      )
      const rowChangable = data.some(cell => isUndefined(cell.changable) || cell.changable === true)
      // show toggle button if `showExpandedToggle` is set to true
      // and there is a render function for expanded row
      const showToggle = showExpandedToggle && isFunction(renderExpandedRow)

      return (
        <TableRowComponent
          {...rowProps}
          key={key}
          blockName={BLOCK_NAME}
          className={classes}
          changable={changable || rowChangable}
          expandedRow={expandedRow[key] || false}
          onClick={onClick}
          onExpandedClick={
            showToggle
              ? undefined
              : bindFunction(this.handleExpandedClick, this, key)}
          renderExpandedRow={renderExpandedRow}
          expandedRowProps={expandedRowProps}
          showExpandedToggle={showExpandedToggle}
        >
          {this.renderTableCell(data, sectionName, showToggle, key)}
        </TableRowComponent>
      )
    })
  }

  /**
     * Render component
     *
     * @return {ReactElement}
     */
  render() {
    const {
      className,
      options: {
        tableClassName,
        theadClassName,
        tbodyClassName,
        tfootClassName,
      } = {},
      data,
      thead,
      tbody,
      tfoot,
      modifiers,
    } = this.props

    const tableClasses = composeClassName(
      BLOCK_NAME,
      tableClassName,
      className,
      composeModifiersClassName(BLOCK_NAME, modifiers),
    )

    return (
      <table className={tableClasses}>
        {thead}

        {!thead &&
          <TableSection
            blockName={BLOCK_NAME}
            className={theadClassName}
            sectionName={SECTION_TYPE.THEAD}
          >
            {this.renderTableRow(data.header, SECTION_TYPE.THEAD)}
          </TableSection>
        }

        {tbody}

        {!tbody &&
          <TableSection
            blockName={BLOCK_NAME}
            className={tbodyClassName}
            sectionName={SECTION_TYPE.TBODY}
          >
            {this.renderTableRow(data.body, SECTION_TYPE.TBODY)}
          </TableSection>
        }

        {tfoot}

        {!tfoot &&
          <TableSection
            blockName={BLOCK_NAME}
            className={tfootClassName}
            sectionName={SECTION_TYPE.TFOOT}
          >
            {this.renderTableRow(data.foot, SECTION_TYPE.TFOOT)}
          </TableSection>
        }
      </table>
    )
  }
}

export default Table
