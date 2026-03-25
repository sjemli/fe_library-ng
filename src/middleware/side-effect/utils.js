import { isDefined } from '@leveris/library-utils/common'

/**
 * Creates favicon element
 * @returns {HTMLElement}
 */
export const createFavicon = () => {
  const favicon = document.createElement('link')

  favicon.rel = 'shortcut icon'
  favicon.type = 'image/x-icon'
  return favicon
}

/**
 * Gets favicon link element
 * @returns {?HTMLElement}
 */
export const getFaviconLink = () => document.querySelector('link[rel="shortcut icon"]')

/**
 * Checks if favicon is present and returns this favicon element
 * If favicon is missing, it creates new favicon and returns the new one
 * @returns {HTMLElement}
 */
export const createFaviconIfNotExists = () => {
  const faviconLink = getFaviconLink()

  if (!faviconLink) {
    const favicon = createFavicon()
    document.getElementsByTagName('head')[0].appendChild(favicon)
    return favicon
  }

  return faviconLink
}

const faviconElement = createFaviconIfNotExists()

export const state = {
  originalTitle: document.title,
  faviconElement,
  originalFaviconUrl: faviconElement.href,
}

/**
 * Sets favicon to new url
 *
 * @param {string} url - new favicon url
 */
export const setFavicon = url => {
  if (isDefined(url)) {
    state.originalFaviconUrl = faviconElement.href
    faviconElement.href = url
  }
}

/**
 * Resets favicon to original state
 */
export const resetFavicon = () => {
  faviconElement.href = state.originalFaviconUrl
}

/**
 * Prepends page title with given text
 *
 * @param {string} text
 */
export const setTitle = text => {
  if (isDefined(text)) {
    document.title = `${text} | ${state.originalTitle}`
  }
}

/**
 * Resets page title to original state
 */
export const resetTitle = () => {
  document.title = state.originalTitle
}

/**
 * Set modal open class to body
 */
export const setModalOpen = () => {
  document.body.classList.toggle('modal-open', true)
}

/**
 * Reset modal open class to body tag
 */
export const resetModalOpen = () => {
  document.body.classList.toggle('modal-open', false)
}

/**
 * Set new html lang attr
 * @see https://www.w3schools.com/tags/ref_language_codes.asp
 *
 * @param {string} language ISO language string
 */
export const setHtmlLang = language => {
  document.getElementsByTagName('html')[0].setAttribute('lang', language)
}
