/* global expect, jest */
import {
  hasher,
  clear,
  set,
  get,
  remove,
} from './storage'
import { hash } from './math'

describe('utils/storage', () => {
  describe('hasher', () => {
    const OLD_ENV = process.env
    beforeEach(() => {
      jest.resetModules()
    })
    afterEach(() => {
      process.env = OLD_ENV
    })
    it('should be hashed key', () => {
      expect(hasher('test')).toBe(`@${hash('test', 256)}`)
    })
    it('should be set env APP_NAME_SHORT', () => {
      process.env = {
        ...OLD_ENV,
        APP_NAME_SHORT: 'TEST_APP',
      }
      expect(hasher('test')).toBe(`@${hash('TEST_APPtest', 256)}`)
    })
  })
  describe('clear', () => {
    it('should be called clear', () => {
      const spyClear = jest.spyOn(Storage.prototype, 'clear')
      clear()
      expect(spyClear).toHaveBeenCalledTimes(1)
      expect(spyClear).toHaveBeenNthCalledWith(1)
    })
  })
  describe('set', () => {
    it('should be set something into storage', () => {
      const spySetItem = jest.spyOn(Storage.prototype, 'setItem')
      set('TestKey', 'TestValue')
      expect(spySetItem).toHaveBeenCalledTimes(1)
      expect(spySetItem).toHaveBeenNthCalledWith(1, hasher('TestKey'), 'TestValue')
    })
  })
  describe('get', () => {
    it('should be get data from storage', () => {
      const spyGetItem = jest.spyOn(Storage.prototype, 'getItem')
      get('TestKey')
      expect(spyGetItem).toHaveBeenCalledTimes(1)
      expect(spyGetItem).toHaveBeenNthCalledWith(1, hasher('TestKey'))
    })
  })
  describe('remove', () => {
    it('should be remove data from storage', () => {
      const spyRemoveItem = jest.spyOn(Storage.prototype, 'removeItem')
      remove('TestKey')
      expect(spyRemoveItem).toHaveBeenCalledTimes(1)
      expect(spyRemoveItem).toHaveBeenNthCalledWith(1, hasher('TestKey'))
    })
  })
})
