import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Map, List } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import FormattedMessage from '@leveris/library-formatted-message'
import Icon from '@leveris/library-icon'
import Button from '@leveris/library-button'
import { GeneratedTable, generatedTableColumnPropType } from '@leveris/library-table'
import commonMessages from '@leveris/library-common/messages/common'
import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction, isDefined } from '@leveris/library-utils/common'
import { momentNow } from '@leveris/library-utils/time'
import { createBem } from '@leveris/library-utils/bem'
import {
  fieldTypeMappings,
} from '@leveris/library-generated-form'

import messages from './messages'

import {
  LIB_FORM_TABLE_COLUMN,
  DELETE_ACTION_TYPE,
} from './constants'

const BLOCK_NAME = 'lib-form-table'
const bem = createBem(BLOCK_NAME)

/**
 * Form table
 *
 * @property {Array.<Object>}  fields - list of fields for row in a table
 *                                    in same format as is for generated form
 * @property {Immutable.List<Immutable.Map>} initialValues - immutable list of
 *                                    values for fiels in a row
 * @property {Object}          inputPropsMap - mapping of field name to prop in value object
 * @property {boolean}         dynamic - adds deleteing and adding new rows
 * @property {string}          prefix - used for key generation for each row and col
 * @property {string}          actionColumnTitle - title for column with trash bin
 * @property {function}        isItemDeletable - predicate to determine if the item can be deleted
 * @property {function}        isItemEditable - predicate to determine if the item can be edited
 *
 * @example
 *
 * <FormTable
 *   columns={[
 *     {
 *       type: LIB_FORM_TABLE_COLUMN.FORM,
 *       field: {
 *         inputName: 'amount',
 *         type: fieldTypes.number,
 *       }
 *     },
 *     {
 *       type: LIB_FORM_TABLE_COLUMN.FORM,
 *       field: {
 *         inputName: 'currency',
 *         type: fieldTypes.select,
 *       }
 *     },
 *     {
 *       type: LIB_FORM_TABLE_COLUMN.COLUMN,
 *       column: {
 *           headerMessage: messages.id,
 *           name: 'id',
 *           type: FormTable.COLUMN_TYPES.LINK,
 *           prop: 'id',
 *           typeFormatterParams: [
 *             `deposit.transactions.detail`,
 *             ['id'],
 *            'idTransaction'
 *           ]
 *         },
 *     },
 *   ]}
 *   initialValues={List([
 *     Map({
 *       amount: {
 *         amount: 100,
 *         currency: 'EUR',
 *       }
 *     })
 *   ]}
 *   inputPropsMap={{
 *     amount: ['amount', 'amount']
 *     currency: 'currency'
 *   }}
 * />
 */
export default class FormTable extends Component {
  static COLUMN_TYPES = GeneratedTable.COLUMN_TYPES
  static COLUMN_WIDTH = GeneratedTable.COLUMN_WIDTH
  static TABLE_COLUMN = LIB_FORM_TABLE_COLUMN
  static ALIGN = GeneratedTable.ALIGN
  static DELETE_ACTION_TYPE = DELETE_ACTION_TYPE

  static propTypes = {
    columns: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.oneOf([
          LIB_FORM_TABLE_COLUMN.FORM,
          LIB_FORM_TABLE_COLUMN.COLUMN,
        ]).isRequired,
        field: PropTypes.shape({
          inputName: PropTypes.string.isRequired,
          type: PropTypes.string.isRequired,
          label: PropTypes.node,
        }),
        column: generatedTableColumnPropType,
      })
    ).isRequired,
    initialValues: ImmutablePropTypes.listOf(
      ImmutablePropTypes.map
    ),
    values: ImmutablePropTypes.listOf(
      ImmutablePropTypes.map
    ),
    inputPropsMap: PropTypes.object,
    prefix: PropTypes.string.isRequired,
    itemPropId: PropTypes.string,
    dynamic: PropTypes.bool,
    showFirstRow: PropTypes.bool,
    disableRemoveLastRow: PropTypes.bool,
    addNewRowTitle: PropTypes.node,
    actionColumnTitle: PropTypes.node,
    isItemDeletable: PropTypes.func,
    isItemEditable: PropTypes.func,
    maxRows: PropTypes.number,
    deleteActionType: PropTypes.oneOf([
      DELETE_ACTION_TYPE.ICON,
      DELETE_ACTION_TYPE.LINK,
    ]),
  }

  static defaultProps = {
    inputPropsMap: {},
    addNewRowTitle: <FormattedMessage {...messages.addNewRow} />,
    actionColumnTitle: <FormattedMessage {...messages.actions} />,
    isItemDeletable: undefined,
    isItemEditable: undefined,
    dynamic: false,
    showFirstRow: false,
    disableRemoveLastRow: false,
    initialValues: List(),
    values: List(),
    itemPropId: 'id',
    maxRows: undefined,
    deleteActionType: DELETE_ACTION_TYPE.ICON,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)
    const {
      itemPropId,
      initialValues,
    } = this.props

    this.state = {
      data: initialValues.map((item, index) => {
        if (item.has(itemPropId) === false) {
          const nowTime = momentNow().valueOf()
          return item.set(itemPropId, nowTime + index)
        }

        return item
      }),
    }

    this.handleAddNewRow = bindFunction(this.handleAddNewRow, this)
  }

  /**
   * Get derived state from props
   * @param {Object} props
   * @param {Object} state
   * @return {Object}
   */
  static getDerivedStateFromProps(props, state) {
    const {
      itemPropId,
      values,
    } = props
    const {
      data,
    } = state
    let newData = data

    if (values.isEmpty() === false) {
      newData = data.map(item => {
        const updateValue = values
          .find(value => {
            return String(value.get(itemPropId)) === String(item.get(itemPropId))
          }, undefined, Map())

        if (updateValue.isEmpty() === false) {
          return item.merge(updateValue)
        }

        return item
      })
    }

    return {
      data: newData,
    }
  }

  /**
   * Component did mount
   */
  componentDidMount() {
    const {
      showFirstRow,
    } = this.props
    const {
      data: stateData,
    } = this.state

    if (showFirstRow && stateData.isEmpty()) {
      this.handleAddNewRow()
    }
  }

  /**
   * Deleted clicked row
   * @param {number} index
   */
  handleDeleteRow(index) {
    const {
      itemPropId,
    } = this.props

    const {
      data,
    } = this.state

    const itemIndex = data.findIndex(item => item.get(itemPropId) === index)

    this.setState({
      data: data.delete(itemIndex),
    })
  }

  /**
   * Add new row to table
   */
  handleAddNewRow() {
    const {
      itemPropId,
      columns,
      inputPropsMap,
    } = this.props
    const newItem = columns.reduce((acc, { field = {}, column = {} }) => {
      const {
        inputName,
        initialValue,
      } = field
      const {
        prop,
      } = column
      const propName = inputName || prop

      return acc.set(inputPropsMap[propName] || propName, initialValue)
    }, Map())

    this.setState({
      data: this.state.data.push(newItem.set(
        itemPropId,
        momentNow().valueOf()
      )),
    })
  }

  /**
   * Renders component
   * @returns {ReactElement}
   */
  render() {
    const {
      columns = [],
      inputPropsMap,
      dynamic,
      prefix,
      addNewRowTitle,
      actionColumnTitle,
      isItemDeletable,
      isItemEditable,
      disableRemoveLastRow,
      maxRows,
      deleteActionType,
      ...props
    } = this.props
    const {
      data: stateData,
    } = this.state

    const fieldColumns = columns.map(column => {
      if (column.type === LIB_FORM_TABLE_COLUMN.FORM) {
        const {
          inputName,
          label,
          type,
          // eslint-disable-next-line no-unused-vars
          initialValue,
          modifiers,
          ...props
        } = column.field

        const tableModifiers = modifiers
          ? Array.isArray(modifiers)
            ? modifiers.concat('input_table')
            : [ modifiers, 'input_table' ]
          : 'input_table'

        return {
          name: inputName,
          header: label,
          type: GeneratedTable.COLUMN_TYPES.FORM_FIELD,
          prop: inputPropsMap[inputName] || inputName,
          formatter: (column, value, item) =>
            isFunction(isItemEditable) && !isItemEditable(item, stateData)
              ? React.cloneElement(
                column, { disabled: true }
              )
              : column,
          typeFormatterParams: [
            inputName,
            fieldTypeMappings[type],
            {
              modifiers: tableModifiers,
              ...props,
            },
          ],
          ...(column.column || {}),
        }
      }

      if (column.type === LIB_FORM_TABLE_COLUMN.COLUMN) {
        return column.column
      }

      return false
    }).filter(Boolean)

    const nonDeletableAction = deleteActionType === DELETE_ACTION_TYPE.LINK
      ? (
        <Button
          option={Button.BUTTON_OPTIONS.ALERT_LINK}
          modifiers={Button.MODIFIERS.TABLE_ACTION_BUTTON}
          className={bem('delete-disabled')}
          disabled
        >
          <FormattedMessage {...commonMessages.delete} />
        </Button>
      )
      : undefined

    const allColumns = dynamic
      ? fieldColumns.concat([
        {
          name: 'delete',
          header: actionColumnTitle,
          type: GeneratedTable.COLUMN_TYPES.TEXT,
          align: GeneratedTable.ALIGN.RIGHT,
          formatter: (column, item, rowIndex) => {
            if (isFunction(isItemDeletable) && !isItemDeletable(item, this.state.data)) {
              return nonDeletableAction
            }

            if (disableRemoveLastRow && stateData.size <= 1) {
              return nonDeletableAction
            }

            return (
              <Button
                option={Button.BUTTON_OPTIONS.ALERT_LINK}
                onClick={bindFunction(this.handleDeleteRow, this, rowIndex)}
                modifiers={Button.MODIFIERS.TABLE_ACTION_BUTTON}
                className={bem('delete-row')}
              >
                {deleteActionType === DELETE_ACTION_TYPE.ICON
                  ? <Icon icon={Icon.ICONS.TRASH} modifiers={[ Icon.MODIFIERS.BUTTON ]} />
                  : <FormattedMessage {...commonMessages.delete} />
                }
              </Button>
            )
          },
        },
      ])
      : fieldColumns

    const showAddRow = isDefined(maxRows)
      ? this.state.data.count() < maxRows
      : true

    return (
      <GeneratedTable
        columns={allColumns}
        prefix={prefix}
        data={this.state.data}
        extraRow={dynamic && showAddRow && {
          key: `${prefix}-extra-row`,
          data: [
            {
              key: `${prefix}-extra-row-col`,
              data: (
                <Button
                  option={Button.BUTTON_OPTIONS.LINK}
                  onClick={this.handleAddNewRow}
                  modifiers={Button.MODIFIERS.TABLE_ACTION_BUTTON}
                  className={bem('add-row')}
                >
                  {addNewRowTitle}
                </Button>
              ),
              colSpan: columns.length + 1,
            },
          ],
        }}
        {...props}
      />
    )
  }
}
