import EventsWidget from './EventsWidget'
import './EventsWidgetContent.scss'

import {
  refreshEvents,
} from './actions'

import reducer, {
  REDUCER_NAME,
} from './reducer'

export {
  EventsWidget,
  reducer,
  REDUCER_NAME,
  refreshEvents,
}

export default EventsWidget
