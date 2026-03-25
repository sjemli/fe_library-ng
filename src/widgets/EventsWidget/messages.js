import { defineMessages } from 'react-intl'

import {
  COLUMNS,
  LIB_EVENTS_CREATED_BY,
} from './constants'

export default defineMessages({
  [`tableHeader-${COLUMNS.CREATED_DATE}`]: {
    id: 'library.eventsWidget.tableHeaderCreatedDate',
    description: 'Events widget table title',
    defaultMessage: 'Created date',
  },
  [`tableHeader-${COLUMNS.EVENT}`]: {
    id: 'library.eventsWidget.tableHeaderEvent',
    description: 'Events widget table title',
    defaultMessage: 'Event',
  },
  [`tableHeader-${COLUMNS.DETAIL}`]: {
    id: 'library.eventsWidget.tableHeaderDetail',
    description: 'Events widget table title',
    defaultMessage: 'Detail',
  },
  [`tableHeader-${COLUMNS.CREATOR_TYPE}`]: {
    id: 'library.eventsWidget.tableHeaderCreatorType',
    description: 'Events widget table title',
    defaultMessage: 'Created by',
  },
  [`tableHeader-${COLUMNS.CREATOR_NAME}`]: {
    id: 'library.eventsWidget.tableHeaderCreatorName',
    description: 'Events widget table title',
    defaultMessage: 'Name',
  },
  eventType: {
    id: 'library.eventsWidget.eventType',
    description: 'Event type filter',
    defaultMessage: 'Event type',
  },
  createdAt: {
    id: 'library.eventsWidget.createdAt',
    description: 'Created at filter',
    defaultMessage: 'Created date',
  },
  createdBy: {
    id: 'library.eventsWidget.createdBy',
    description: 'Created by filter',
    defaultMessage: 'Created by',
  },
  [`createdBy-${LIB_EVENTS_CREATED_BY.OPERATOR}`]: {
    id: 'library.eventsWidget.createdByOperator',
    description: 'Created by option',
    defaultMessage: 'Operator',
  },
  [`createdBy-${LIB_EVENTS_CREATED_BY.CUSTOMER}`]: {
    id: 'library.eventsWidget.createdByCustomer',
    description: 'Created by option',
    defaultMessage: 'Customer',
  },
  [`createdBy-${LIB_EVENTS_CREATED_BY.SYSTEM}`]: {
    id: 'library.eventsWidget.createdBySystem',
    description: 'Created by option',
    defaultMessage: 'System',
  },
})
