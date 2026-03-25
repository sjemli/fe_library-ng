import messages from './messages'
import {
  MODIFIERS,
  STATUS,
} from './constants'

export const RECORD_STATUS_CONFIG = {
  PLANNED: {
    message: messages[`status-${STATUS.PLANNED}`],
    modifier: MODIFIERS.PLANNED,
  },
  FUTURE: {
    message: messages[`status-${STATUS.PLANNED}`],
    modifier: MODIFIERS.PLANNED,
  },
  CURRENT: {
    message: messages[`status-${STATUS.CURRENT}`],
    modifier: MODIFIERS.CURRENT,
  },
  ACTIVE: {
    message: messages[`status-${STATUS.CURRENT}`],
    modifier: MODIFIERS.CURRENT,
  },
  EXPIRED: {
    message: messages[`status-${STATUS.EXPIRED}`],
    modifier: MODIFIERS.EXPIRED,
  },
  CLOSED: {
    message: messages[`status-${STATUS.EXPIRED}`],
    modifier: MODIFIERS.EXPIRED,
  },
  DEFAULT: {
    message: messages[`status-${STATUS.DEFAULT}`],
    modifier: MODIFIERS.DEFAULT,
  },
}

export const LOAN_STATUS_CONFIG = {
  NEW: {
    message: messages[`status-${STATUS.NEW}`],
    modifier: MODIFIERS.NEW,
  },
  ACTIVE: {
    message: messages[`status-${STATUS.ACTIVE}`],
    modifier: MODIFIERS.ACTIVE,
  },
  LATE: {
    message: messages[`status-${STATUS.LATE}`],
    modifier: MODIFIERS.LATE,
  },
  ACCELERATED: {
    message: messages[`status-${STATUS.ACCELERATED}`],
    modifier: MODIFIERS.ACCELERATED,
  },
  CLOSED: {
    message: messages[`status-${STATUS.CLOSED}`],
    modifier: MODIFIERS.CLOSED,
  },
  EARLY_TERMINATED: {
    message: messages[`status-${STATUS.EARLY_TERMINATED}`],
    modifier: MODIFIERS.CLOSED,
  },
}
