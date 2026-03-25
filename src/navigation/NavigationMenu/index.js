import NavigationMenu from './NavigationMenu'
import {
  NAVIGATION_MENU_REDUCER as navigationMenuReducerName,
} from './constants'
import navigationMenuReducer from './reducer'

export * from './actions'
export {
  navigationMenuReducerName,
  navigationMenuReducer,
}

export default NavigationMenu
