/* global expect, jest */
import {
  MODAL_SHOW,
  MODAL_HIDE,
  MODALS_HIDE,
} from '@leveris/library-modal'
import storage from '@leveris/library-utils/storage'

import {
  AS_TITLE_SET,
  AS_TITLE_RESET,
  AS_FAVICON_SET,
  AS_FAVICON_RESET,
  AS_REDIRECT_TO_URI,
  AS_STORAGE_SET,
  AS_STORAGE_REMOVE,
  AS_STORAGE_CLEAR,
  AS_SET_HTML_LANG,
} from './constants'

import * as utils from './utils'
import sideEffectMiddleware from './middleware'

describe('middleware/side-effect/middleware', () => {

  let mockDispatch = undefined
  let mockStore = undefined
  let mockNext = undefined
  let middleware = undefined

  /**
   * Test function triggering by action
   * @param {string} type
   * @param {Object} spyModule
   * @param {string} spyMethod
   * @param {Object} actionParams
   * @param {Array} spyArgs
   * @param {boolean} [mockNextShouldBeCalled=false]
   */
  const testFunctionCallFromMW = (
    type,
    spyModule,
    spyMethod,
    actionParams = {},
    spyArgs,
    mockNextShouldBeCalled = false,
  ) => {
    const spy = jest.spyOn(spyModule, spyMethod)

    middleware({
      type,
      ...actionParams,
    })

    if (spyArgs) {
      expect(spy).toHaveBeenCalledWith(...spyArgs)
    } else {
      expect(spy).toHaveBeenCalled()
    }

    if (mockNextShouldBeCalled) {
      expect(mockNext).toHaveBeenCalled()
    } else {
      expect(mockNext).not.toHaveBeenCalled()
    }
  }

  beforeEach(() => {
    mockDispatch = jest.fn()
    mockStore = {
      dispatch: mockDispatch,
    }
    mockNext = jest.fn()
    middleware = sideEffectMiddleware(mockStore)(mockNext)
  })

  it('should pass action not for this middleware', () => {
    const action = {
      type: 'TEST_ACTION',
    }
    middleware(action)
    expect(mockNext).toBeCalledWith(action)
  })

  it('should call storage.clear for AS_STORAGE_CLEAR', () => {
    testFunctionCallFromMW(
      AS_STORAGE_CLEAR,
      storage,
      'clear'
    )
  })

  it('should call storage.clear for AS_STORAGE_REMOVE', () => {
    const key = 'someKey'

    testFunctionCallFromMW(
      AS_STORAGE_REMOVE,
      storage,
      'remove',
      { key },
      [ key ],
    )
  })

  it('should call storage.clear for AS_STORAGE_SET', () => {
    const key = 'someKey'
    const value = 'someValue'

    testFunctionCallFromMW(
      AS_STORAGE_SET,
      storage,
      'set',
      { key, value },
      [ key, value ],
    )
  })

  it('should redirect to uri for AS_REDIRECT_TO_URI', () => {
    const uri = '/url'
    window.location.replace = jest.fn()

    middleware({
      type: AS_REDIRECT_TO_URI,
      uri,
    })

    expect(window.location.replace).toHaveBeenCalledWith(uri)
    expect(mockNext).not.toHaveBeenCalled()
  })

  it('should call setTitle for AS_TITLE_SET', () => {
    const title = 'someTitle'
    testFunctionCallFromMW(
      AS_TITLE_SET,
      utils,
      'setTitle',
      { title },
      [ title ],
    )
  })

  it('should call resetTitle for AS_TITLE_RESET', () => {
    testFunctionCallFromMW(
      AS_TITLE_RESET,
      utils,
      'resetTitle',
    )
  })

  it('should call setFavicon for AS_FAVICON_SET', () => {
    const url = '/someurl'
    testFunctionCallFromMW(
      AS_FAVICON_SET,
      utils,
      'setFavicon',
      { url },
      [ url ],
    )
  })

  it('should call resetFavicon for AS_FAVICON_RESET', () => {
    testFunctionCallFromMW(
      AS_FAVICON_RESET,
      utils,
      'resetFavicon',
    )
  })

  it('should call setModalOpen for MODAL_SHOW', () => {
    testFunctionCallFromMW(
      MODAL_SHOW,
      utils,
      'setModalOpen',
      {},
      [],
      true,
    )
  })

  it('should call resetModalOpen for MODALS_HIDE and MODAL_HIDE', () => {
    testFunctionCallFromMW(
      MODALS_HIDE,
      utils,
      'resetModalOpen',
      {},
      [],
      true,
    )
    testFunctionCallFromMW(
      MODAL_HIDE,
      utils,
      'resetModalOpen',
      {},
      [],
      true,
    )
  })

  it('should call setHtmlLang for AS_SET_HTML_LANG', () => {
    const language = 'cs'

    testFunctionCallFromMW(
      AS_SET_HTML_LANG,
      utils,
      'setHtmlLang',
      { language },
      [ language ]
    )
  })
})

