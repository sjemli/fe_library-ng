/* global expect */
import PropTypes from 'prop-types'
import { Map } from 'immutable'
import {
  API_STATE_NAMES,
  generateApiStatePropTypes,
  getApiStateObject,
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
} from './reducer'
import { prefixString } from './common'

describe('@leveris/library-urils/reducer', () => {
  let state = Map()
  beforeEach(() => {
    state = Map().merge(getInitialApiState()).merge(getInitialApiState('test'))
  })
  describe('generateApiStatePropTypes', () => {
    it('should get default api prop types', () => {
      const propTypes = {
        [prefixString(API_STATE_NAMES.LOADED)]: PropTypes.bool,
        [prefixString(API_STATE_NAMES.REQUESTING)]: PropTypes.bool,
        [prefixString(API_STATE_NAMES.ERROR)]: PropTypes.bool,
        [prefixString(API_STATE_NAMES.STATUS_CODE)]: PropTypes.number,
      }
      expect(generateApiStatePropTypes()).toEqual(propTypes)
    })
    it('should get prefixed api prop types', () => {
      const propTypes = {
        [prefixString(API_STATE_NAMES.LOADED, 'test')]: PropTypes.bool,
        [prefixString(API_STATE_NAMES.REQUESTING, 'test')]: PropTypes.bool,
        [prefixString(API_STATE_NAMES.ERROR, 'test')]: PropTypes.bool,
        [prefixString(API_STATE_NAMES.STATUS_CODE, 'test')]: PropTypes.number,
      }
      expect(generateApiStatePropTypes('test')).toEqual(propTypes)
    })
  })
  describe('getApiStateObject', () => {
    it('should get default api state object', () => {
      const result = {
        [prefixString(API_STATE_NAMES.LOADED)]: false,
        [prefixString(API_STATE_NAMES.REQUESTING)]: false,
        [prefixString(API_STATE_NAMES.ERROR)]: false,
        [prefixString(API_STATE_NAMES.STATUS_CODE)]: undefined,
      }
      expect(getApiStateObject(state)).toEqual(result)
    })
    it('should get prefixed `in` api state object', () => {
      const result = {
        [prefixString(API_STATE_NAMES.LOADED)]: false,
        [prefixString(API_STATE_NAMES.REQUESTING)]: false,
        [prefixString(API_STATE_NAMES.ERROR)]: false,
        [prefixString(API_STATE_NAMES.STATUS_CODE)]: undefined,
      }
      expect(getApiStateObject(state, 'test')).toEqual(result)
    })
    it('should get prefixed `out` api state object', () => {
      const result = {
        [prefixString(API_STATE_NAMES.LOADED, 'test2')]: false,
        [prefixString(API_STATE_NAMES.REQUESTING, 'test2')]: false,
        [prefixString(API_STATE_NAMES.ERROR, 'test2')]: false,
        [prefixString(API_STATE_NAMES.STATUS_CODE, 'test2')]: undefined,
      }
      expect(getApiStateObject(state, 'test', 'test2')).toEqual(result)
    })
  })
  describe('getInitialApiState', () => {
    it('should get default initial api state', () => {
      const result = {
        [prefixString(API_STATE_NAMES.LOADED)]: false,
        [prefixString(API_STATE_NAMES.REQUESTING)]: false,
        [prefixString(API_STATE_NAMES.ERROR)]: false,
        [prefixString(API_STATE_NAMES.STATUS_CODE)]: undefined,
      }
      expect(getInitialApiState()).toEqual(Map(result))
    })
    it('should get prefixed initial api state', () => {
      const result = {
        [prefixString(API_STATE_NAMES.LOADED, 'test')]: false,
        [prefixString(API_STATE_NAMES.REQUESTING, 'test')]: false,
        [prefixString(API_STATE_NAMES.ERROR, 'test')]: false,
        [prefixString(API_STATE_NAMES.STATUS_CODE, 'test')]: undefined,
      }
      expect(getInitialApiState('test')).toEqual(Map(result))
    })
  })
  describe('getRequestingApiState', () => {
    it('should get default requesting api state', () => {
      expect(getRequestingApiState(state)).toEqual(
        state.set(prefixString(API_STATE_NAMES.REQUESTING), true)
      )
    })
    it('should get prefix requesting api state', () => {
      expect(getRequestingApiState(state, 'test')).toEqual(
        state.set(prefixString(API_STATE_NAMES.REQUESTING, 'test'), true)
      )
    })
  })
  describe('getLoadedApiState', () => {
    it('should get default loaded api state', () => {
      expect(getLoadedApiState(state)).toEqual(
        state.set(prefixString(API_STATE_NAMES.LOADED), true)
      )
    })
    it('should get prefix loaded api state', () => {
      expect(getLoadedApiState(state, 'test')).toEqual(
        state.set(prefixString(API_STATE_NAMES.LOADED, 'test'), true)
      )
    })
  })
  describe('getErrorApiState', () => {
    it('should get default error api state', () => {
      expect(getErrorApiState(state)).toEqual(
        state.set(prefixString(API_STATE_NAMES.ERROR), true)
      )
    })
    it('should get prefix error api state', () => {
      expect(getErrorApiState(state, 'test')).toEqual(
        state.set(prefixString(API_STATE_NAMES.ERROR, 'test'), true)
      )
    })
  })
})
