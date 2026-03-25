import { defineMessages } from 'react-intl'

import { STATUS } from './constants'

export default defineMessages({
  [`status-${STATUS.PLANNED}`]: {
    id: 'ldb.status.statusPlanned',
    description: 'Status name - Planned',
    defaultMessage: 'Planned',
  },
  [`status-${STATUS.CURRENT}`]: {
    id: 'ldb.status.statusCurrent',
    description: 'Status name - Current',
    defaultMessage: 'Current',
  },
  [`status-${STATUS.EXPIRED}`]: {
    id: 'ldb.status.statusExpired',
    description: 'Status name - Expired',
    defaultMessage: 'Expired',
  },
  [`status-${STATUS.NEW}`]: {
    id: 'ldb.status.statusNew',
    description: 'Status name - New',
    defaultMessage: 'New',
  },
  [`status-${STATUS.ACTIVE}`]: {
    id: 'ldb.status.statusActive',
    description: 'Status name - Active',
    defaultMessage: 'Active',
  },
  [`status-${STATUS.ACCELERATED}`]: {
    id: 'ldb.status.statusAccelerated',
    description: 'Status name - Accelerated',
    defaultMessage: 'Accelerated',
  },
  [`status-${STATUS.LATE}`]: {
    id: 'ldb.status.statusLate',
    description: 'Status name - Late',
    defaultMessage: 'Late',
  },
  [`status-${STATUS.EARLY_TERMINATED}`]: {
    id: 'ldb.status.statusEarlyTerminated',
    description: 'Status name - Early terminated',
    defaultMessage: 'Early terminated',
  },
})
