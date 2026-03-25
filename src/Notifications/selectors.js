import { createSelector } from 'reselect'
import { REDUCER_NAME } from './reducer'

const STATE_GROUP_NAME = 'library'

/**
 * Notifications state getter
 * @param {Object} state
 * @return {Immutable.OrgerMap}
 */
const getNotifications = state => state[STATE_GROUP_NAME][REDUCER_NAME]

export const notificationsSelector = createSelector(
  getNotifications,
  notifications => ({ notifications })
)
