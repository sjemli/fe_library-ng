import {
  joinRelativeURL,
  prefixedRelativeUrl,
} from '@leveris/library-utils/common'

import {
  reportError,
  ERROR_CATEGORY,
} from '@leveris/library-utils/errors'
import { setHtmlLang } from '@leveris/middleware-side-effect/actions'
import {
  AS_LOCALISATION_FETCHED,
  AS_LOCALISATION_LANGUAGE,
  AS_LOCALISATION_SET_LOCALE_MAP,
} from './constants'

/**
 * Action creater for set map language to locale
 * @param {Object} localeMap
 * @return {Object}
 */
export const setLocaleMap = localeMap => ({
  type: AS_LOCALISATION_SET_LOCALE_MAP,
  languagesLocale: localeMap,
})

/**
 * Action creator for messages loaded
 *
 * @param {Object} messages
 * @param {string} language
 * @return {Object}
 */
export const localeLoaded = (messages, language) => ({
  type: AS_LOCALISATION_FETCHED,
  messages,
  language,
})

/**
 * Action creator for change language
 *
 * @param {string} language
 * @return {Object|function}
 */
export const setLanguage = language => {
  return {
    type: AS_LOCALISATION_LANGUAGE,
    language,
  }
}

/**
 * Change language
 *
 * @param {string} language - language
 * @returns {function}
 */
export const changeLanguage = language => {
  return async (dispatch, getState) => {
    const state = getState()
    const hasLanguageLoaded = state.root.localisations.hasIn(['messages', language])
    const localeCode = state.root.localisations.get('languagesLocale', {})[language]

    if (hasLanguageLoaded) {
      dispatch(setLanguage(language))
      dispatch(setHtmlLang(language))
    } else {
      const locale = await getLocales(localeCode, prefixedRelativeUrl())
      dispatch(localeLoaded(locale, language))
      dispatch(setLanguage(language))
      dispatch(setHtmlLang(language))
    }
  }
}

/**
 * Fetch action for download language dictionary
 *
 * @param {string} locale
 * @param {string} [prefix='']
 * @param {string} [path='locale']
 * @return {Promise}
 */
export const getLocales = async (locale, prefix = '', path = '/locales/dict') => {
  const FALLBACK_PATH = '/locale'
  if (process.env.DONT_USE_EXTERNAL_DICTIONARY) {
    path = FALLBACK_PATH
  }
  const cacheHash = process.env.BUILD_NUMBER === 'N/A'
    ? ''
    : `?${process.env.BUILD_NUMBER}`

  // provided messages files (localy and by dictionary) use '_' (underscore) instead of '-' (dash)
  const languageToLoad = locale.replace('-', '_')
  const messagesUrl =
    `${joinRelativeURL(prefix, `${path}/${languageToLoad}-messages.json`)}${cacheHash}`

  const response = await fetch(messagesUrl)
  const responseContentType = response.headers.get('Content-Type')

  if (response.status === 200 && responseContentType.indexOf('application/json') !== -1) {
    return response.json()
  }

  // try get translation from fallback path
  if (path !== FALLBACK_PATH) {
    reportError(
      ERROR_CATEGORY.LOCALISATION_LOAD,
      `Cannot load localisations from ${path}. Fallback to ${FALLBACK_PATH}`,
      undefined,
      {
        messagesUrl,
      }
    )
    return getLocales(locale, prefix, FALLBACK_PATH)
  }

  return reportError(
    ERROR_CATEGORY.LOCALISATION_LOAD,
    'Cannot load localisations',
    undefined,
    {
      messagesUrl,
    }
  )
}
