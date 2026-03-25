import './Notifications.scss'
import Notifications from './Notifications'
import reducer, { REDUCER_NAME } from './reducer'
import {
  addNotification,
  removeNotification,
  removeNotifications,
  removeAllNotifications,
} from './actions'
import {
  NOTIFICATION_TYPES,
} from './constants'

export {
  REDUCER_NAME,
  reducer,
  Notifications,
  addNotification,
  removeNotification,
  removeNotifications,
  removeAllNotifications,
  NOTIFICATION_TYPES,
}

export default Notifications
