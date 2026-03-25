import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Iterable } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import Multiselect from '@leveris/library-multiselect-with-pills'
import DateRangePicker from '@leveris/library-date-range-picker'
import Search, {
  SEARCH_TYPE,
} from '@leveris/library-search'
import commonMessages from '@leveris/library-common/messages/common'
import { DATE_FORMAT_MIDNIGHT } from '@leveris/library-common/constants/general'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import {
  validators,
} from '@leveris/library-form'

import EventsWidgetTable from './EventsWidgetTable'
import messages from './messages'
import {
  LIB_EVENTS_CREATED_BY,
} from './constants'
import { getFormName } from './utils'

const BLOCK_NAME = 'lib-events-widget-content'
const bem = createBem(BLOCK_NAME)

const CREATED_BY_OPTS = [
  LIB_EVENTS_CREATED_BY.SYSTEM,
  LIB_EVENTS_CREATED_BY.CUSTOMER,
  LIB_EVENTS_CREATED_BY.OPERATOR,
].map(createdBy => ({
  label: <FormattedMessage {...messages[`createdBy-${createdBy}`]} />,
  value: createdBy,
}))

/**
 * Cards widget content
 */
export class EventsWidgetContent extends Component {

  static propTypes = {
    types: ImmutablePropTypes.map,
    entityType: PropTypes.string.isRequired,
    entityId: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
  }

  static defaultProps = {
    entityId: undefined,
    types: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.prepareSubmitData = bindFunction(this.prepareSubmitData, this)
  }

  /**
   * Prepare filter data
   * @param {Object} data
   * @returns {Object}
   */
  prepareSubmitData(data = {}) {
    const {
      entityType,
      entityId,
    } = this.props

    return {
      ...data,
      entityType,
      entityId,
    }
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      types,
      searchEndpoint,
      searchEndpointParams,
      getEndpoint,
      getEndpointParams,
      entityType,
      entityId,
    } = this.props

    if (!Iterable.isIterable(types)) {
      return false
    }

    const filters = [
      {
        inputComponent: Multiselect,
        props: {
          inputName: 'eventType',
          label: <FormattedMessage {...messages.eventType} />,
          modifiers: Multiselect.WIDTH_MODIFIER.M,
          options: types.map((translation, code) => ({
            label: translation,
            value: code,
          })).toArray(),
          showNullOption: true,
          nullOptionLabelMessage: commonMessages.selectAll,
          groupClassName: bem('type'),
        },
      },
      {
        inputComponent: DateRangePicker,
        props: {
          label: <FormattedMessage {...messages.createdAt} />,
          inputName: 'createdAt',
          outputDateFormat: DATE_FORMAT_MIDNIGHT,
          modifiers: DateRangePicker.WIDTH_MODIFIER.L,
          formOptions: {
            validators: [ validators.isDateRange() ],
          },
          groupClassName: bem('createdAt'),
        },
      },
      {
        inputComponent: Multiselect,
        props: {
          inputName: 'creatorType',
          label: <FormattedMessage {...messages.createdBy} />,
          modifiers: Multiselect.WIDTH_MODIFIER.M,
          options: CREATED_BY_OPTS,
          showNullOption: true,
          nullOptionLabelMessage: commonMessages.selectAll,
          groupClassName: bem('createdBy'),
        },
      },
    ]

    return (
      <Search
        modifiers={[ Search.MODIFIERS.NO_SPACING ]}
        className={bem()}
        searchName={getFormName(entityType, entityId)}
        searchEndpoint={searchEndpoint}
        searchEndpointParams={searchEndpointParams}
        getEndpoint={getEndpoint}
        getEndpointParams={getEndpointParams}
        prepareSubmitData={this.prepareSubmitData}
        resultComponent={EventsWidgetTable}
        resultComponentProps={{
          types,
        }}
        type={SEARCH_TYPE.FILTER}
        filters={filters}
        fulltextClassName={bem('fulltext')}
        submitButtonClassName={bem('submit')}
        resetButtonClassName={bem('reset')}
        noAutofocus
      />
    )
  }
}

export default EventsWidgetContent
