/* global expect, jest */
import { storageUpdate } from './storageActions'
import { AS_AUTH_TOKEN_EXPIRATION, AS_AUTH_TOKEN_KEY } from '../../constants/auth'
import { hasher } from '../../utils/storage'

import storeMiddleware from './middleware'

describe('middleware/storage/middleware', () => {
  let mockDispatch = undefined
  let mockStore = undefined
  let mockNext = undefined
  let middleware = undefined
  beforeEach(() => {
    mockDispatch = jest.fn()
    mockStore = {
      dispatch: mockDispatch,
    }
    mockNext = jest.fn()
    middleware = storeMiddleware(mockStore)(mockNext)
  })
  it('should be send random action', () => {
    const action = {
      type: 'TEST_ACTION',
      exit: true,
    }
    middleware(action)
    expect(mockDispatch).not.toBeCalled()
    expect(mockNext).toBeCalledWith(action)
  })
  it('should be send default update storage action', () => {
    const action = storageUpdate({ key: 'testKey' })
    middleware(action)
    expect(mockDispatch).not.toBeCalled()
    expect(mockNext).toBeCalledWith(action)
  })
  it(`should be send update ${AS_AUTH_TOKEN_KEY} key action`, () => {
    const action = storageUpdate({
      key: hasher(AS_AUTH_TOKEN_KEY),
      newValue: 'test1',
      oldValue: 'Test1',
    })
    middleware(action)
    expect(mockDispatch).not.toBeCalled()
    expect(mockNext).toBeCalledWith(action)
  })
  it(`should be send update ${AS_AUTH_TOKEN_EXPIRATION} key action`, () => {
    const action = storageUpdate({
      key: hasher(AS_AUTH_TOKEN_EXPIRATION),
      newValue: 'test1',
      oldValue: 'Test1',
    })
    middleware(action)
    expect(mockDispatch).not.toBeCalled()
    expect(mockNext).toBeCalledWith(action)
  })
  it(`should be send remove ${AS_AUTH_TOKEN_KEY} key action`, () => {
    const action = storageUpdate({
      key: hasher(AS_AUTH_TOKEN_EXPIRATION),
      newValue: null,
      oldValue: 'Test1',
    })
    middleware(action)
    expect(mockDispatch).toHaveBeenCalledTimes(1)
    expect(mockNext).not.toBeCalledWith(action)
  })
  it(`should be send remove ${AS_AUTH_TOKEN_EXPIRATION} key action`, () => {
    const action = storageUpdate({
      key: hasher(AS_AUTH_TOKEN_EXPIRATION),
      newValue: null,
      oldValue: 'Test1',
    })
    middleware(action)
    expect(mockDispatch).toHaveBeenCalledTimes(1)
    expect(mockNext).not.toBeCalledWith(action)
  })
  it('should be send clear storage action', () => {
    const action = storageUpdate({
      key: null,
      newValue: null,
      oldValue: null,
    })
    middleware(action)
    expect(mockDispatch).toHaveBeenCalledTimes(1)
    expect(mockNext).not.toBeCalledWith(action)
  })
  it('should be send clear storage action IE style', () => {
    const action = storageUpdate({
      key: '',
      newValue: '',
      oldValue: '',
    })
    middleware(action)
    expect(mockDispatch).toHaveBeenCalledTimes(1)
    expect(mockNext).not.toBeCalledWith(action)
  })
})
