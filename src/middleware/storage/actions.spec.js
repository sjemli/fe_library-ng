/* global expect, jest */
import {
  registerStorageGlobalEventListener,
  storageEventHandler,
} from './storageActions'
import { AS_STORAGE_UPDATE } from './constants'

describe('actions/storageActions', () => {
  describe('storageEventHandler', () => {
    it('should be called dispatch with params', () => {
      const dispatchMock = jest.fn()
      const storeMock = {
        dispatch: dispatchMock,
      }
      const eventMock = {
        type: 'storage',
        bubbles: true,
        cancelable: true,
        key: 'key',
        oldValue: 'oldValue',
        newValue: 'newValue',
        url: 'url',
      }
      storageEventHandler(storeMock, eventMock)
      expect(dispatchMock).toBeCalled()
      expect(dispatchMock).toBeCalledWith({
        type: AS_STORAGE_UPDATE,
        payload: {
          type: 'storage',
          bubbles: true,
          cancelable: true,
          key: 'key',
          oldValue: 'oldValue',
          newValue: 'newValue',
          url: 'url',
        },
      })
    })
  })
  describe('registerStorageGlobalEventListener', () => {
    it('should be register global handler', () => {
      const spyAddEventListener = jest.spyOn(window, 'addEventListener')
      const fn = jest.fn()
      registerStorageGlobalEventListener({}, fn)

      expect(spyAddEventListener).toHaveBeenCalledTimes(1)
      expect(spyAddEventListener).toBeCalledWith('storage', fn)
    })
  })
})
