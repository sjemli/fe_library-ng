import React, { Component } from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Iterable, List, Map } from 'immutable'

import Table from '@leveris/library-table'
import { createBem } from '@leveris/library-utils/bem'
import FormattedMessage from '@leveris/library-formatted-message'
import FormatteDate from '@leveris/library-formatted-date'

import {
  eventPropType,
} from './propTypes'
import messages from './messages'
import { COLUMNS } from './constants'

const BLOCK_NAME = 'lib-events-widget-table'
const bem = createBem(BLOCK_NAME)

const COLUMNS_TYPES = {
  [COLUMNS.CREATED_DATE]: Table.COLUMN_TYPES.DATE,
}

const COLUMNS_LIST = [
  COLUMNS.CREATED_DATE,
  COLUMNS.EVENT,
  COLUMNS.DETAIL,
  COLUMNS.CREATOR_TYPE,
  COLUMNS.CREATOR_NAME,
]

const COLUMNS_PROPS = {
  [COLUMNS.CREATED_DATE]: 'createdAt',
  [COLUMNS.EVENT]: 'type',
  [COLUMNS.DETAIL]: 'info',
  [COLUMNS.CREATOR_TYPE]: 'creatorType',
  [COLUMNS.CREATOR_NAME]: 'createdByName',
}

/**
 * Cards widget table
 */
export class EventsWidgetTable extends Component {
  static propTypes = {
    result: ImmutablePropTypes.listOf(eventPropType),
    types: ImmutablePropTypes.map,
  }

  static defaultProps = {
    result: List(),
    types: Map(),
  }

  /**
   * Prepare rendering data for table
   * @return {Object}
   */
  prepareTableHeader() {
    return {
      key: '',
      data: COLUMNS_LIST.map(name => {
        const message = messages[`tableHeader-${name}`] || messages[name]

        return {
          key: `events-widget-list-table-header-${name}`,
          type: COLUMNS_TYPES[name],
          className: bem('column-heading', [ name ]),
          data: <FormattedMessage {...message} />,
        }
      }),
    }
  }

  /**
   * Prepare rendering data for table
   *
   * @param {Immutable.List} result
   * @return {Object}
   */
  prepareTableData(result) {
    return {
      header: [ this.prepareTableHeader() ],
      body: Iterable.isIterable(result) && result.map(item => {
        const id = item.get('id')
        const key = `events-widget-list-event-${id}`

        return {
          key,
          data: COLUMNS_LIST.map(name => ({
            key: `${key}-${name}`,
            type: COLUMNS_TYPES[name],
            className: bem('column', [ name ]),
            data: this.renderCell(name, item),
          })),
        }
      }).toJS(),
    }
  }

  /**
   * Render cell
   *
   * @param {string} column
   * @param {Immutable.Map} item
   * @return {ReactElement}
   */
  renderCell(column, item) {
    const propName = COLUMNS_PROPS[column].split('.')
    const propValue = item.getIn(propName, '')

    if (column === COLUMNS.CREATED_DATE) {
      return (
        <FormatteDate
          value={propValue}
          time
        />
      )
    }

    if (column === COLUMNS.EVENT) {
      const types = this.props.types
      return types && types.get(propValue, propValue)
    }

    if (column === COLUMNS.CREATOR_TYPE) {
      return (
        <FormattedMessage
          {...messages[`createdBy-${propValue}`]}
        />
      )
    }

    return propValue
  }


  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      result,
    } = this.props

    return (
      <div className={BLOCK_NAME}>
        <Table
          options={{
            tbodyClassName: bem('tbody'),
            tableClassName: bem('table'),
          }}
          data={this.prepareTableData(result)}
        />
      </div>
    )
  }
}

export default EventsWidgetTable
