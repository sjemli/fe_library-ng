/* global expect, jest */
import * as authUtils from '@leveris/platform-auth'

import * as modelValidation from './modelValidation'
import ApiError from '../ApiError'

import {
  createApiRequest,
  checkModelValidation,
  callApiAction,
} from './api'

/**
 * Create empty request helper
 * @returns {Object}
 */
const createEmptyRequest = () => ({
  endpoint: {
    path: '/some/path',
    method: 'post',
  },
  headers: {
    'x-active-language': undefined,
    'device': undefined,
  },
  actions: {},
  urlParams: undefined,
  upload: undefined,
  body: undefined,
  payload: undefined,
  options: undefined,
})

describe('platform-api/middleware/api', () => {
  describe('createApiRequest', () => {
    it('should create api request object', () => {
      expect(
        createApiRequest(
          {
            endpoint: {
              path: '/some/path',
              method: 'post',
            },
            headers: {
              'some-action-header': 2,
            },
            actions: 'actions',
            body: 'body',
            payload: 'actionPayload',
            upload: 'upload',
            params: { param1: 'test' },
            options: 'options',
          },
          'language',
          { 'global-header': true },
        )
      ).toEqual({
        endpoint: {
          path: '/some/path',
          method: 'post',
        },
        headers: {
          'x-active-language': 'language',
          'some-action-header': 2,
          'global-header': true,
        },
        body: 'body',
        actions: 'actions',
        urlParams: { param1: 'test' },
        upload: 'upload',
        payload: 'actionPayload',
        options: 'options',
      })
    })

    it('should create api request object with auth headers', () => {
      const tokenMock = jest.spyOn(authUtils, 'getToken')
      tokenMock.mockImplementation(() => 'token')

      const getSessionID = jest.spyOn(authUtils, 'getSessionId')
      getSessionID.mockImplementation(() => 'ssid')

      expect(
        createApiRequest(
          {
            endpoint: {
              path: '/some/path',
              method: 'post',
            },
          },
          'language',
          {},
        )
      ).toEqual({
        ...createEmptyRequest(),
        headers: {
          'x-active-language': 'language',
          'authorization': 'Bearer token',
          'ssid': 'ssid',
        },
      })
    })
  })

  describe('checkModelValidation', () => {
    it('should return false when no model is provided', () => {
      const hasModelMock = jest.spyOn(modelValidation, 'hasModel')
      hasModelMock.mockImplementation(() => false)

      expect(checkModelValidation({})).toBe(false)
      hasModelMock.mockRestore()
    })

    it('should call validateBody when model provided', () => {
      const validateBodyMock = jest.spyOn(modelValidation, 'validateBody')
      validateBodyMock.mockImplementation(() => {})

      const hasModelMock = jest.spyOn(modelValidation, 'hasModel')
      hasModelMock.mockImplementation(() => true)

      const endpointMethod = {
        model: 'model',
        modelValidators: 'modelValidators',
        modelTypeValidators: 'modelTypeValidators',
        contentTypes: 'contentTypes',
      }

      checkModelValidation(endpointMethod, 'payload')

      expect(validateBodyMock).toHaveBeenCalledWith(
        'model',
        'contentTypes',
        'payload',
        false,
        'modelValidators',
        'modelTypeValidators',
      )

      hasModelMock.mockRestore()
    })

    it('should set isFormData to true when FormData provided', () => {
      const validateBodyMock = jest.spyOn(modelValidation, 'validateBody')
      validateBodyMock.mockImplementation(() => {})

      const hasModelMock = jest.spyOn(modelValidation, 'hasModel')
      hasModelMock.mockImplementation(() => true)

      const endpointMethod = {
        model: 'model',
        modelValidators: 'modelValidators',
        modelTypeValidators: 'modelTypeValidators',
        contentTypes: 'contentTypes',
      }

      const payload = new FormData()
      checkModelValidation(endpointMethod, payload)

      expect(validateBodyMock).toHaveBeenCalledWith(
        'model',
        'contentTypes',
        payload,
        true,
        'modelValidators',
        'modelTypeValidators',
      )

      hasModelMock.mockRestore()
    })
  })
  describe('callApiAction', () => {
    let mockNext
    let mockStore

    beforeEach(() => {
      mockNext = jest.fn()
      mockStore = {
        getState: jest.fn(() => ({})),
      }
    })

    it('should reject with error when no endpoint is provided', async () => {
      await expect(
        callApiAction(
          mockNext,
          mockStore,
          {
            method: 'method',
          }
        )
      ).rejects.toEqual(
        new ApiError('[api/middleware] missing endpoint in api action')
      )
    })
  })
})

