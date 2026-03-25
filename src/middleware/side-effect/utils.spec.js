/* global expect */

import * as utils from './utils'

/**
 * Get document favicon helper function
 * @returns {HTMLElement}
 */
const getDocumentFaviconLink = () => document.querySelector('link[rel="shortcut icon"]')

/**
 * Add links to head
 * @param {HTMLElement} link
 * @returns {HTMLElement}
 */
const addLinkToHead = link => document.getElementsByTagName('head')[0].appendChild(link)

describe('middleware/side-effect/utils', () => {

  describe('originalTitle', () => {
    it('should store document title', () => {
      expect(utils.state.originalTitle).toEqual('Appstore Test Title')
    })
  })

  describe('createFavicon', () => {
    it('should create new favicon link element', () => {
      const link = utils.createFavicon()
      expect(link.outerHTML).toEqual('<link rel="shortcut icon" type="image/x-icon">')
    })
  })

  describe('getFaviconLink', () => {
    it('should return no favicon link, where there is none', () => {
      // clean existing
      const link = getDocumentFaviconLink()
      link.remove()

      expect(utils.getFaviconLink()).toEqual(null)

      // restore back
      addLinkToHead(link)
    })

    it('should return favicon link, where there is one', () => {
      // clean existing
      const link = getDocumentFaviconLink()
      link.remove()

      // create test favicon
      const favicon = document.createElement('link')
      favicon.rel = 'shortcut icon'
      addLinkToHead(favicon)
      expect(utils.getFaviconLink()).toEqual(favicon)

      // remove test one
      favicon.remove()

      // restore original
      addLinkToHead(link)
    })
  })

  describe('createFaviconIfNotExists', () => {
    it('should create favicon when none exists', () => {
      // remove eixsting link
      const originalLink = getDocumentFaviconLink()
      originalLink.remove()

      const result = utils.createFaviconIfNotExists()
      const newFavicon = utils.createFavicon()
      expect(result).toEqual(newFavicon)
      expect(getDocumentFaviconLink()).toEqual(newFavicon)

      // revert original link back
      getDocumentFaviconLink().remove()
      addLinkToHead(originalLink)
    })
  })

  describe('faviconElement', () => {
    it('should have favicon link', () => {
      expect(utils.state.faviconElement).toEqual(utils.getFaviconLink())
    })
  })

  describe('setFavicon', () => {
    it('should set href when provided and store previous in originalFaviconUrl', () => {

      // store original
      const link = getDocumentFaviconLink()
      const linkOriginalUrl = link.href

      // re-set original href for this test
      link.href = 'http://some.host/original/url'

      utils.setFavicon('http://some.host/some/url')

      expect(getDocumentFaviconLink().href).toEqual('http://some.host/some/url')
      expect(utils.state.originalFaviconUrl).toEqual('http://some.host/original/url')

      // restore favicon
      link.href = linkOriginalUrl
    })
  })

  describe('resetFavicon', () => {
    it('should reset favicon href', () => {
      // store for restoring back after test
      const faviconUrl = utils.state.faviconElement.href
      const originalFaviconUrl = utils.state.originalFaviconUrl

      utils.state.faviconElement.href = 'http://some.host/some/icon'
      utils.state.originalFaviconUrl = 'http://some.host/some/original/icon'

      utils.resetFavicon()

      expect(utils.state.faviconElement.href).toEqual('http://some.host/some/original/icon')

      // restore favicons state
      utils.state.faviconElement.href = faviconUrl
      utils.state.originalFaviconUrl = originalFaviconUrl
    })
  })

  describe('setTitle', () => {
    it('should not prepand title with undefined text', () => {
      utils.setTitle()

      expect(document.title).toEqual('Appstore Test Title')
    })

    it('should prepand title with some text', () => {
      const originalTitle = document.title

      utils.setTitle('Some Title')
      expect(document.title).toEqual('Some Title | Appstore Test Title')

      utils.setTitle('AAA')
      expect(document.title).toEqual('AAA | Appstore Test Title')

      utils.setTitle('')
      expect(document.title).toEqual(' | Appstore Test Title')

      // restore to pre-test state
      document.title = originalTitle
    })
  })

  describe('resetTitle', () => {
    it('should reset title to original state', () => {
      const originalTitle = document.title
      utils.setTitle('Some Title')

      expect(document.title).not.toEqual(originalTitle)
      utils.resetTitle()

      expect(document.title).toEqual(originalTitle)
    })
  })

  describe('setModalOpen', () => {
    it('should add modal-open class to body', () => {
      document.body.classList.remove('modal-open')

      utils.setModalOpen()
      expect(document.body.classList.contains('modal-open')).toBeTruthy()

      document.body.classList.remove('modal-open')
    })
  })

  describe('resetModalOpen', () => {
    it('should remove modal-open class from body', () => {
      document.body.classList.toggle('modal-open', true)

      utils.resetModalOpen()
      expect(document.body.classList.contains('modal-open')).toBeFalsy()
    })
  })

  describe('setHtmlLang', () => {
    it('should set html lang attribute', () => {
      const htmlElement = document.getElementsByTagName('html')[0]
      const originalLang = htmlElement.lang

      // remove existing attribute for the test
      htmlElement.removeAttribute('lang')

      utils.setHtmlLang('testLang')
      expect(htmlElement.lang).toEqual('testLang')

      // reset to original state
      htmlElement.lang = originalLang
    })
  })
})

