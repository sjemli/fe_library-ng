/* global expect, jest */
import {
  trim,
  isDefined,
  isUndefined,
  isNil,
  isEmptyString,
  isFunction,
  isIntlMessage,
  getQueryParamByName,
  removeDuplicates,
  dataURItoBlob,
  prefixedRelativeUrl,
  joinRelativeURL,
  decorate,
  capitalizeFirstLetter,
  prefixString,
  splitArray,
  range,
} from './common'

describe('@leveris/library-utils/common', () => {
  describe('trim', () => {
    const testStrings = [
      'Lorem ipsum dolor sit amet   ',
      '   Lorem ipsum dolor sit amet',
      '   Lorem ipsum dolor sit amet   ',
      'Lorem ipsum dolor sit amet',
    ]
    const resultString = 'Lorem ipsum dolor sit amet'

    testStrings.forEach(str => {
      it(`test trim on string '${str}'`, () => {
        expect(trim(str)).toEqual(resultString)
      })
    })
  })
  describe('isDefined', () => {
    it('should be undefined', () => {
      expect(isDefined(undefined)).toBeFalsy()
      expect(isDefined(void 0)).toBeFalsy()
    })
    it('should be defined', () => {
      expect(isDefined(0)).toBeTruthy()
      expect(isDefined('test')).toBeTruthy()
      expect(isDefined(['test'])).toBeTruthy()
      expect(isDefined({ test: 1 })).toBeTruthy()
    })
  })
  describe('isUndefined', () => {
    it('should be undefined', () => {
      expect(isUndefined(undefined)).toBeTruthy()
      expect(isUndefined(void 0)).toBeTruthy()
    })
    it('should be defined', () => {
      expect(isUndefined(0)).toBeFalsy()
      expect(isUndefined('test')).toBeFalsy()
      expect(isUndefined(['test'])).toBeFalsy()
      expect(isUndefined({ test: 1 })).toBeFalsy()
    })
  })
  describe('isNil', () => {
    it('should be null', () => {
      expect(isNil(null)).toBeTruthy()
    })
    it('should be undefined', () => {
      expect(isNil(undefined)).toBeTruthy()
      expect(isNil(void 0)).toBeTruthy()
    })
    it('should be defined', () => {
      expect(isNil(0)).toBeFalsy()
      expect(isNil('test')).toBeFalsy()
      expect(isNil(['test'])).toBeFalsy()
      expect(isNil({ test: 1 })).toBeFalsy()
    })
  })
  describe('isEmptyString', () => {
    it('should be empty string', () => {
      expect(isEmptyString('')).toBeTruthy()
      expect(isEmptyString(' ')).toBeFalsy()
    })
    it('should be null', () => {
      expect(isEmptyString(null)).toBeTruthy()
    })
    it('should be undefined', () => {
      expect(isEmptyString(undefined)).toBeTruthy()
      expect(isEmptyString(void 0)).toBeTruthy()
    })
    it('should be defined', () => {
      expect(isEmptyString(0)).toBeFalsy()
      expect(isEmptyString('test')).toBeFalsy()
      expect(isEmptyString(['test'])).toBeFalsy()
      expect(isEmptyString({ test: 1 })).toBeFalsy()
    })
  })
  describe('isFunction', () => {
    it('should be function', () => {
      expect(isFunction(() => {})).toBeTruthy()
      expect(isFunction(new Error())).toBeFalsy()
    })
    it('should be something else', () => {
      expect(isFunction(0)).toBeFalsy()
      expect(isFunction('test')).toBeFalsy()
      expect(isFunction(['test'])).toBeFalsy()
      expect(isFunction({ test: 1 })).toBeFalsy()
      expect(isFunction(undefined)).toBeFalsy()
      expect(isFunction(void 0)).toBeFalsy()
      expect(isFunction(null)).toBeFalsy()
    })
  })
  describe('isIntlMessage', () => {
    const mockIntlMessage = { id: 'test', defaultMessage: 'Lorem ipsum dolor sit amet' }
    it('should be itnl message object', () => {
      expect(isIntlMessage(mockIntlMessage)).toBeTruthy()
      expect(isIntlMessage({ ...mockIntlMessage, id: void 0 })).toBeFalsy()
      expect(isIntlMessage({ ...mockIntlMessage, defaultMessage: void 0 })).toBeFalsy()
      expect(isIntlMessage({})).toBeFalsy()
    })
  })
  describe('getQueryParamByName', () => {
    beforeEach(() => {
      // @see https://www.ryandoll.com/post/2018/3/29/jest-and-url-mocking
      // eslint-disable-next-line max-len
      window.history.pushState({}, 'Test Title', '/test.html?query=true&lorem=Lorem%20ipsum%20dolor%20sit%20amet')
    })
    it('should be get query parameter', () => {
      expect(getQueryParamByName('query')).toBeTruthy()
      expect(getQueryParamByName('lorem')).toEqual('Lorem ipsum dolor sit amet')
    })
    it('should be get non exist query', () => {
      expect(getQueryParamByName('nonExist')).toEqual('')
    })
  })
  describe('removeDuplicates', () => {
    const arrayMock = [ 1, 2, 3, 3, 'a', 2, 'a', 'b', 1 ]
    const resultArr = [ 1, 2, 3, 'a', 'b' ]
    it('should remove duplicities from array', () => {
      expect(removeDuplicates(arrayMock)).toEqual(resultArr)
    })
  })
  describe('dataURItoBlob', () => {
    // eslint-disable-next-line max-len
    const mockDataUri = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20version%3D%221.1%22%20baseProfile%3D%22full%22%20width%3D%22undefined%22%20height%3D%22undefined%22%3E%20%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22grey%22%2F%3E%20%20%3Ctext%20x%3D%220%22%20y%3D%2220%22%20font-size%3D%2220%22%20text-anchor%3D%22start%22%20fill%3D%22white%22%3Eundefinedxundefined%3C%2Ftext%3E%20%3C%2Fsvg%3E'

    it('should get blob from dataUri', () => {
      expect(dataURItoBlob(mockDataUri)).toBeInstanceOf(Blob)
    })
  })
  describe('prefixedRelativeUrl', () => {
    const oldEnv = process.env
    beforeEach(() => {
      jest.resetModules()
      process.env = { ...oldEnv }
    })
    afterEach(() => {
      process.env = oldEnv
    })
    it('should be prefixed path by default', () => {
      expect(prefixedRelativeUrl('')).toEqual('/')
      expect(prefixedRelativeUrl('path/to/page')).toEqual('/path/to/page')
      expect(prefixedRelativeUrl('path', 'to', 'page')).toEqual('/path/to/page')
    })
    it('should be prefixed path by env', () => {
      process.env.PUBLIC_PATH = '/test'
      expect(prefixedRelativeUrl('')).toEqual('/test')
      expect(prefixedRelativeUrl('path/to/page')).toEqual('/test/path/to/page')
      expect(prefixedRelativeUrl('path', 'to', 'page')).toEqual('/test/path/to/page')
    })
  })
  describe('joinRelativeURL', () => {
    it('should be join url to string', () => {
      expect(joinRelativeURL()).toEqual('/')
      expect(joinRelativeURL('path/to/page')).toEqual('/path/to/page')
      expect(joinRelativeURL('/path/to/page')).toEqual('/path/to/page')
      expect(joinRelativeURL('path/to//page')).toEqual('/path/to/page')
      expect(joinRelativeURL('path', 'to', 'page')).toEqual('/path/to/page')
      expect(joinRelativeURL('path', '/', 'to', 'page')).toEqual('/path/to/page')
      expect(joinRelativeURL('/', 'path', 'to', 'page')).toEqual('/path/to/page')
      expect(joinRelativeURL('/', undefined, 'to', 'page')).toEqual('/to/page')
      expect(joinRelativeURL('/', {}, 'page')).toEqual('/page')
    })
  })
  describe('decorate', () => {
    it('should be decorate', () => {
      const mockFn = jest.fn()
      /**
       * Easy decorator
       * @param {function} fn
       * @return {function}
       */
      const decorator = fn => {
        fn()
        return fn
      }

      decorate(decorator)(mockFn)
      expect(mockFn.mock.calls.length).toEqual(1)
      decorate(decorator, decorator, decorator)(mockFn)
      expect(mockFn.mock.calls.length).toEqual(4)
    })
  })
  describe('capitalizeFirstLetter', () => {
    it('should do first letter capitalize', () => {
      expect(capitalizeFirstLetter('lorem ipsum dolor sit amet'))
        .toEqual('Lorem ipsum dolor sit amet')
      expect(capitalizeFirstLetter('Lorem ipsum dolor sit amet'))
        .toEqual('Lorem ipsum dolor sit amet')
      expect(capitalizeFirstLetter('lOrem ipsum dolor sit amet'))
        .toEqual('LOrem ipsum dolor sit amet')
      expect(capitalizeFirstLetter('l')).toEqual('L')
      expect(capitalizeFirstLetter('')).toEqual('')
    })
  })
  describe('prefixString', () => {
    it('should be prefix string', () => {
      expect(prefixString('string', 'prefix')).toEqual('prefixString')
      expect(prefixString('String', 'prefix')).toEqual('prefixString')
      expect(prefixString('String', 'Prefix')).toEqual('PrefixString')
      expect(prefixString('string', '')).toEqual('String')
      expect(prefixString('String')).toEqual('String')
      expect(prefixString('string')).toEqual('string')
    })
  })
  describe('splitArray', () => {
    it('should be array splited', () => {
      expect(splitArray([ 1, 2, 3, 4, 5, 6, 7, 8, 9, 0 ]))
        .toEqual([ [ 1, 2 ], [ 3, 4 ], [ 5, 6 ], [ 7, 8 ], [ 9, 0 ] ])
      expect(splitArray([ 1, 2, 3, 4, 5, 6, 7, 8, 9, 0 ], 5))
        .toEqual([ [ 1, 2, 3, 4, 5 ], [ 6, 7, 8, 9, 0 ] ])
      expect(splitArray([ 1, 2, 3, 4, 5, 6, 7, 8, 9, 0 ], 0))
        .toEqual([])
    })
  })
  describe('range', () => {
    it('should generate empty array', () => {
      expect(range(0, 0)).toEqual([])
    })
    it('should generate array from range', () => {
      expect(range(0, 3)).toEqual([0, 1, 2])
    })
    it('should generate array from range starting with negative number', () => {
      expect(range(-2, 0)).toEqual([-2, -1])
    })
    it('should generate empty array from negative range', () => {
      expect(range(0, -2)).toEqual([])
    })
  })
})
