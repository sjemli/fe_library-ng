/* global expect, jest */

import * as authUtils from '@leveris/platform-auth'

import { authenticate } from './auth'

describe('middleware/api/middleware/auth', () => {

  describe('authenticate', () => {
    it('should add auth header when token is available', () => {
      const tokenMock = jest.spyOn(authUtils, 'getToken')
      tokenMock.mockImplementation(() => 'token')

      const headers = authenticate()
      expect(headers['authorization']).toEqual('Bearer token')
    })

    it('should not add auth header when token is not available', () => {
      const tokenMock = jest.spyOn(authUtils, 'getToken')
      tokenMock.mockImplementation(() => false)

      const headers = authenticate()
      expect(headers['authorization']).toBe(undefined)
    })

    it('should add session id header when ssid is available', () => {
      const tokenMock = jest.spyOn(authUtils, 'getSessionId')
      tokenMock.mockImplementation(() => 'ssid_value')

      const headers = authenticate()
      expect(headers['ssid']).toEqual('ssid_value')
    })

    it('should not add session id header when ssid is not available', () => {
      const tokenMock = jest.spyOn(authUtils, 'getSessionId')
      tokenMock.mockImplementation(() => undefined)

      const headers = authenticate()
      expect(headers['ssid']).toBe(undefined)
    })
  })

})

