import { defineMessages } from 'react-intl'
import { TASK_STATUSES } from '../constants/tasks'

export default defineMessages({
  [`taskStatus-${TASK_STATUSES.NEW}`]: {
    id: 'ldb.task.statusNew',
    description: 'Task content status label - new',
    defaultMessage: 'ToDo',
  },
  [`taskStatus-${TASK_STATUSES.LATE}`]: {
    id: 'ldb.task.statusLate',
    description: 'Task content status label - late',
    defaultMessage: 'Late',
  },
  rejectApplication: {
    id: 'ldb.task.rejectApplicationLabel',
    description: 'Reject application label',
    defaultMessage: 'Reject application',
  },
})
