/* global expect, jest */

import apiMiddleware from './middleware'
import * as api from './middleware/api'
import { AS_API_CALL } from './constants'

describe('middleware/api/middleware', () => {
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

    middleware = apiMiddleware(mockStore)(mockNext)
  })

  it('should pass any non api action', () => {
    const action = {
      type: 'TEST_ACTION',
      payload: {},
    }
    middleware(action)
    expect(mockNext).toBeCalledWith(action)
  })

  it('should callApiAction when validation action is passed', () => {
    const apiAction = { apiAction: true }
    const apiPayload = { payload: 'payload' }

    const action = {
      type: AS_API_CALL,
      payload: apiPayload,
      ...apiAction,
    }

    const callApiActionMock = jest.spyOn(api, 'callApiAction')
    callApiActionMock.mockImplementation(() => {})

    middleware(action)

    expect(callApiActionMock).toHaveBeenCalledWith(
      mockNext,
      mockStore,
      action,
    )
  })
})

