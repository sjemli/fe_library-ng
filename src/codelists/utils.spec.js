/* global expect */
import { fromJS } from 'immutable'

import { getCodeList } from './utils'

const data = {
  test: {
    code: 'aa',
    descrption: 'aaa',
  },
}

const apiState = {
  requesting: false,
  loaded: true,
  error: false,
}

/**
 * Codelist state
 * @returns {Object}
 */
const codelists = fromJS({
  '/api/test/!getNames': {
    data,
    apiState,
  },
})

const endpoint = {
  path: '/api/test/!getNames',
  method: 'get',
}

describe('@leveris/library-codelists/utils', () => {
  describe('getCodeList', () => {
    it('should return data for endpoint', () => {
      expect(getCodeList(codelists, endpoint)).toEqual({ data: fromJS(data), apiState })
    })
  })
})

