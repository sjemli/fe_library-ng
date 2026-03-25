import { Map } from 'immutable'
import { createSelector } from 'reselect'

import { REDUCER_NAME as INTL_REDUCER_NAME } from './reducer'

/**
 * Get active language from redux state
 * @param {Object} state
 * @return {string|undefined}
 */
export const getActiveLanguage = state => state.root[INTL_REDUCER_NAME]
  .get('language')

/**
 * Get reacti-intl messages object
 * @param {Object} state
 * @return {Object}
 */
const getIntlMessages = state => state.root[INTL_REDUCER_NAME]
  .getIn([ 'messages', getActiveLanguage(state) ], Map()).toObject()

/**
 * Get language to locale map
 * @param {Object} state
 * @return {Object}
 */
const getLanguageLocaleMap = state => state.root[INTL_REDUCER_NAME]
  .get('languagesLocale', {})

/**
 * Intl provider selector
 */
export const intlProviderSelector = createSelector(
  getActiveLanguage,
  getIntlMessages,
  getLanguageLocaleMap,
  (locale, messages, languagesLocale) => ({
    locale: languagesLocale[locale] || locale,
    messages,
  })
)
