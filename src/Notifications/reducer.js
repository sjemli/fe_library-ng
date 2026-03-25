import { Map, OrderedMap } from 'immutable'

import { generateKey } from '@leveris/library-utils/math'

import {
  NOTIFICATION_ADD,
  NOTIFICATION_REMOVE,
  NOTIFICATION_REMOVE_BATCH,
  NOTIFICATIONS_REMOVE_ALL,
} from './constants'

const initialState = OrderedMap()

export const REDUCER_NAME = 'notifications'

/**
 * Redux data transformer for notifications container
 *
 * @param {Immutable.OrderedMap} state - redux subtree store state
 * @param {Object} action - redux action to be processed
 *
 * @return {Immutable.OrderedMap} new (transformed) redux state
 */
export default (state = initialState, action) => {

  switch (action.type) {

    // add a notification to store.root.notifications
    case NOTIFICATION_ADD: {
      const idNotification = action.id || generateKey()
      const newNotification = Map(action.notification).merge({ idNotification })
      return state.merge({ [idNotification]: newNotification })
    }

    // remove a notification from store.root.notifications
    case NOTIFICATION_REMOVE: {
      return state.delete(action.idNotification)
    }

    // remove multiple notifications
    case NOTIFICATION_REMOVE_BATCH: {
      const ids = action.notificationIds

      return ids
        ? state.filter(notification => !ids.includes(notification.get('idNotification')))
        : state
    }

    // remove all notifications
    case NOTIFICATIONS_REMOVE_ALL: {
      return initialState
    }

  }

  return state
}
