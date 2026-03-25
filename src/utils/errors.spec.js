/* global expect */
import {
  bindFunction,
  hideQueryParamsData,
  maskToken,
} from './errors'

const testString = 'Blanditiis aliquid magnam. Explicabo natus aut doloremque ea enim.'

const href = 'https://test/test/'
const location = {
  href,
}
const shortQueryParam = 'code=ab'
const longQueryParam = 'value=l5d=65locqpccdc4ddbm2u'
const anonymousShortQueryParam = 'code=***'
const anonymousLongQueryParam = 'value=l***u'
const emptyQueryParam = 'key='

describe('@leveris/library-utils/errors', () => {
  describe('bindFunction', () => {
    it('should be retiutn added args from function', () => {
      /**
       * Mock function
       * @param {string} testString
       * @return {string}
       */
      const mockFunction = testString => {
        return testString
      }

      const bindedMockFunction = bindFunction(mockFunction, null, testString)
      expect(bindedMockFunction()).toEqual(testString)
    })
  })
  describe('hideQueryParamsData', () => {
    it('should return unchanged location', () => {
      expect(hideQueryParamsData(location)).toEqual(href)
    })
    it('should return anonymous short query string', () => {
      expect(hideQueryParamsData({
        href: `${href}?${shortQueryParam}`,
        search: `?${shortQueryParam}`,
      })).toEqual(`${href}?${anonymousShortQueryParam}`)
    })
    it('should return anonymous long query string', () => {
      expect(hideQueryParamsData({
        href: `${href}?${longQueryParam}`,
        search: `?${longQueryParam}`,
      })).toEqual(`${href}?${anonymousLongQueryParam}`)
    })
    it('should return anonymous multiple query strings', () => {
      expect(hideQueryParamsData({
        href: `${href}?${longQueryParam}&${shortQueryParam}`,
        search: `?${longQueryParam}&${shortQueryParam}`,
      })).toEqual(`${href}?${anonymousLongQueryParam}&${anonymousShortQueryParam}`)
    })
    it('should return empty query param', () => {
      expect(hideQueryParamsData({
        href: `${href}?${emptyQueryParam}`,
        search: `?${emptyQueryParam}`,
      })).toEqual(`${href}?${emptyQueryParam}`)
    })
  })
  describe('maskToken', () => {
    it('should return masked token', () => {
      const data = {
        'headers': {
          'content-encoding': 'gzip',
          'content-type': 'application/json; charset=utf-8',
          'date': 'Thu, 02 Jan 2020 16:48:05 GMT',
          'status': '404',
          'vary': 'Accept-Encoding',
          'x-powered-by': 'Express',
        },
        'statusCode': 404,
        'body': {
          'message': 'no API found with those values',
        },
        'request': {
          'headers': {
            'content-type': 'application/json',
            'accept': 'application/json',
            'x-active-language': 'en-US',
            'device': '3326057178.1266842899',
            'authorization': 'Bearer eyJ0ehbGciSC0V6QLGtk_ZhEVGEAnFHKjU',
            'ssid': '2e9f6f6c694049d0a37d1d663f3a0240',
          },
          'method': 'GET',
          'credentials': 'same-origin',
        },
      }

      const maskedData = {
        'headers': {
          'content-encoding': 'gzip',
          'content-type': 'application/json; charset=utf-8',
          'date': 'Thu, 02 Jan 2020 16:48:05 GMT',
          'status': '404',
          'vary': 'Accept-Encoding',
          'x-powered-by': 'Express',
        },
        'statusCode': 404,
        'body': {
          'message': 'no API found with those values',
        },
        'request': {
          'headers': {
            'content-type': 'application/json',
            'accept': 'application/json',
            'x-active-language': 'en-US',
            'device': '3326057178.1266842899',
            'authorization': 'Bearer ***',
            'ssid': '2e9f6f6c694049d0a37d1d663f3a0240',
          },
          'method': 'GET',
          'credentials': 'same-origin',
        },
      }

      expect(maskToken(data)).toEqual(maskedData)
    })
  })
})
