import IntlProvider from './IntlProvider'
import intlReducer, { REDUCER_NAME } from './reducer'
import { getActiveLanguage } from './selectors'
import {
  getLocales,
  setLanguage,
  localeLoaded,
  setLocaleMap,
  changeLanguage,
} from './actions'
import { AS_LOCALISATION_LANGUAGE } from './constants'

export {
  IntlProvider,
  intlReducer,
  REDUCER_NAME,
  AS_LOCALISATION_LANGUAGE,
  getActiveLanguage,
  getLocales,
  setLanguage,
  localeLoaded,
  setLocaleMap,
  changeLanguage,
}

export default IntlProvider
