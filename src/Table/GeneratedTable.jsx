import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Iterable } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import formatters from '@leveris/library-formatters'
import { createBem } from '@leveris/library-utils/bem'
import { isFunction, isDefined } from '@leveris/library-utils/common'
import { bindFunction, reportError, ERROR_CATEGORY } from '@leveris/library-utils/errors'
import {
  showOrEmpty,
  composeClassName,
} from '@leveris/library-utils/components'
import CommonPropTypes from '@leveris/library-common/PropTypes'

import Table from './Table'
import TableExpandedRow from './TableExpandedRow'
import { generatedTableColumnPropType } from './propTypes'

const BLOCK_NAME = 'lib-generated-table'
const bem = createBem(BLOCK_NAME)

/**
 * No-op function
 */
const noop = () => {}

/**
 * Generated table
 *
 * @example
 *
 * <GeneratedTable
 *   baseClassName="transactions"
 *   itemPropId="id"
 *   columns={[
 *     {
 *       headerMessage: messages.status,
 *       name: 'status',
 *       prop: 'status',
 *       formatter: (value, item) => {
 *         return (
 *           <FormattedMessage
 *             {...messages[`status-${value}`]}
 *             className={bem('status', status)}
 *           />
 *         )
 *       }
 *     },
 *     {
 *       headerMessage: messages.id,
 *       name: 'id',
 *       type: GeneratedTable.COLUMN_TYPES.LINK,
 *       prop: 'id',
 *       typeFormatterParams: [
 *         `deposit.transactions.detail`,
 *         ['id'],
 *         'idTransaction'
 *       ]
 *     },
 *     {
 *       headerMessage: messages.date,
 *       name: 'date',
 *       type: GeneratedTable.COLUMN_TYPES.DATE,
 *       prop: 'approvalDate',
 *     },
 *     {
 *       headerMessage: messages.amount,
 *       name: 'amount',
 *       type: GeneratedTable.COLUMN_TYPES.CURRENCY,
 *       prop: 'amount',
 *     },
 *     {
 *       headerMessage: messages.card,
 *       name: 'amount',
 *       className: 'special-card-class',
 *       type: GeneratedTable.COLUMN_TYPES.PAN,
 *       prop: ['card', 'truncatedPan'],
 *       align: GeneratedTable.ALIGN.RIGHT,
 *     },
 *     {
 *       headerMessage: messages.conditionalFormatter,
 *       name: 'showOrHide',
 *       className: 'show-or-hide-card-class',
 *       type: GeneratedTable.COLUMN_TYPES.PAN,
 *       prop: ['card', 'truncatedPan'],
 *       formatter: (el, value, item) => {
 *         // the el is a element produced by type formatted and you can
 *         // conditionally render or hide it when needed using specific column formatter
 *         // The el is available only when there is type formatter specied,
 *         // otherwise it doesn't receive the el
 *         if (item.get('cardholder')) {
 *           return el
 *         } else {
 *           return 'No pan'
 *         }
 *       }
 *     },
 *   ],
 *   rowOnClick: (item) => {
 *     doSomethingWithItem(item)
 *   },
 *   data={List([
 *     Map({
 *       status: 'REALIZED',
 *       id: 1234,
 *       date: '2018-09-12T11:34:12',
 *       amount: Map({
 *         amount: 1234,
 *         currency: 'EUR',
 *       }),
 *       card: Map({
 *         truncatedPan: '1234 123* **** 1923'
 *       })
 *     })
 *   ])}
 * />
 *
 */
export class GeneratedTable extends Component {
  static propTypes = {
    prefix: PropTypes.string.isRequired,
    columns: PropTypes.arrayOf(
      generatedTableColumnPropType,
    ).isRequired,
    messages: PropTypes.object.isRequired,
    rowOnClick: PropTypes.func,
    itemPropId: PropTypes.oneOfType([ PropTypes.string, PropTypes.arrayOf(PropTypes.string) ]),
    baseClassName: PropTypes.string,
    expandedRowComponent: CommonPropTypes.component,
    renderExpandedRow: PropTypes.oneOfType([
      PropTypes.func,
      CommonPropTypes.component,
    ]),
    extraRow: PropTypes.object,
    data: ImmutablePropTypes.list,
    expandedRowProps: PropTypes.object,
    canUseExtendedRow: PropTypes.func,
    singleExpandedDetailOnly: PropTypes.bool,
    showExpandedToggle: PropTypes.bool,
    modifiers: PropTypes.arrayOf(PropTypes.string),
    options: PropTypes.shape({
      tableClassName: PropTypes.string,
      theadClassName: PropTypes.string,
      tbodyClassName: PropTypes.string,
      tfootClassName: PropTypes.string,
    }),
  }

  static defaultProps = {
    messages: {},
    itemPropId: [],
    baseClassName: undefined,
    renderExpandedRow: undefined,
    extendedRowComponent: undefined,
    expandedRowProps: {},
    singleExpandedDetailOnly: false,
    showExpandedToggle: false,
    expandedRowComponent: TableExpandedRow,
    rowOnClick: undefined,
    extraRow: undefined,
    data: undefined,
    modifiers: [],
    options: {},
    canUseExtendedRow: () => true,
  }

  static COLUMN_TYPES = Table.COLUMN_TYPES
  static ALIGN = Table.ALIGN
  static COLUMN_WIDTH = Table.COLUMN_WIDTH

  /**
   * Prepare rendering data for table header
   * @param {function} localBem
   * @return {Object}
   */
  prepareTableHeader(localBem) {
    const {
      columns,
      messages,
      prefix,
    } = this.props

    return {
      key: '',
      data: columns.map(column => {
        const {
          headerMessage,
          header,
          className,
          name,
          ...props
        } = column

        const message = headerMessage || messages[`tableHeader-${name}`] || messages[name]

        return {
          key: `${prefix}-header-${name}`,
          className: composeClassName(
            bem('column-heading', [name]),
            localBem('column-heading', [name]),
            className,
          ),
          data: header
            ? header
            : message && <FormattedMessage {...message} />,
          ...props,
        }
      }),
    }
  }

  /**
   * Prepare rendering data for table
   *
   * @param {Immutable.List} data
   * @param {function} localBem
   * @return {Object}
   */
  prepareTableData(data, localBem) {
    const {
      columns,
      itemPropId,
      prefix,
      rowOnClick,
      extraRow,
      expandedRowComponent,
      renderExpandedRow: ExpandedRowComponent,
      expandedRowProps,
      canUseExtendedRow,
    } = this.props

    let getIn = itemPropId
    if (Array.isArray(itemPropId) === false) {
      getIn = String(itemPropId).split('.')
    }

    const body = Iterable.isIterable(data) && data.map((item, rowIndex) => {
      const id = item.getIn(getIn, rowIndex)
      const key = `${prefix}-column-${id}`
      const generatedTableProps = { item }
      const extendedRowParam = isDefined(ExpandedRowComponent)
        && canUseExtendedRow(item)
        ? {
          component: expandedRowComponent,
          renderExpandedRow: ExpandedRowComponent,
          expandedRowProps: {
            ...expandedRowProps,
            generatedTableProps,
          },
        }
        : {}

      return {
        key,
        ...extendedRowParam,
        data: columns.map((column, colIndex) => {
          const {
            name,
            className,
            ...props
          } = column

          return {
            key: `${key}-${name}`,
            className: composeClassName(
              bem('column', [name]),
              localBem('column', [name]),
              className,
            ),
            data: this.renderCell(column, item, id, colIndex, localBem),
            ...props,
          }
        }),
        onClick: rowOnClick && bindFunction(rowOnClick, this, item),
      }
    }).toJS()

    const fullBody = extraRow && Array.isArray(body)
      ? body.concat([extraRow])
      : body

    return {
      header: [this.prepareTableHeader(localBem)],
      body: fullBody,
    }
  }

  /**
   * Get prop value
   * @param {Immutable.Map} item
   * @param {string|Array.<string>} prop
   * @param {function} [getPropValue]
   * @returns {*}
   */
  getPropValue(item, prop, getPropValue) {
    if (!item) {
      return undefined
    }

    if (isFunction(getPropValue)) {
      return getPropValue(item, prop)
    }

    if (isDefined(prop)) {
      return Array.isArray(prop)
        ? item.getIn(prop, '')
        : item.get(prop, '')
    }

    return undefined
  }

  /**
   * Render cell
   *
   * @param {Object} column
   * @param {Immutable.Map} item
   * @param {number} id
   * @param {number} colIndex
   * @param {function} localBem
   * @return {ReactElement}
   */
  renderCell(column, item, id, colIndex, localBem) {
    const {
      prop,
      getValue,
      type,
      typeFormatterParams = [],
      formatterParams = [],
      formatter,
    } = column

    const propValue = this.getPropValue(item, prop, getValue)

    let el
    if (isFunction(formatters[type])) {
      if (type === GeneratedTable.COLUMN_TYPES.FORM_FIELD
        && typeof typeFormatterParams[1] === 'string') {
        reportError(
          ERROR_CATEGORY.FORM,
          `Use component instead of fieldType '${typeFormatterParams[1]}'`
        )
      }
      el = formatters[type](
        propValue,
        item,
        ...typeFormatterParams,
        id,
        colIndex,
        localBem,
      )
    }

    if (isFunction(formatter)) {
      if (el) {
        return formatter(
          el,
          propValue,
          item,
          ...formatterParams,
          id,
          colIndex,
          localBem,
        )
      } else {
        return showOrEmpty(
          formatter(
            propValue,
            item,
            ...formatterParams,
            id,
            colIndex,
            localBem,
          )
        )
      }
    }

    if (el) {
      return el
    }

    return showOrEmpty(propValue)
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      data,
      baseClassName,
      singleExpandedDetailOnly,
      showExpandedToggle,
      modifiers,
      options,
    } = this.props

    const localBem = baseClassName
      ? createBem(baseClassName)
      : noop

    const classes = composeClassName(
      bem(),
      baseClassName,
    )

    return (
      <div className={classes}>
        <Table
          data={this.prepareTableData(data, localBem)}
          singleExpandedDetailOnly={singleExpandedDetailOnly}
          showExpandedToggle={showExpandedToggle}
          modifiers={modifiers}
          options={options}
        />
      </div>
    )
  }
}

GeneratedTable.NOT_RESPONSIBLE = Table.NOT_RESPONSIBLE
GeneratedTable.SCROLLABLE = Table.SCROLLABLE
GeneratedTable.ALIGN = Table.ALIGN
GeneratedTable.COLUMN_TYPES = Table.COLUMN_TYPES
GeneratedTable.COLUMN_WIDTH = Table.COLUMN_WIDTH

export default GeneratedTable
