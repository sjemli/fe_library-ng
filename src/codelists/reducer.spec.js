/* global expect */
import { Map, OrderedMap, fromJS } from 'immutable'

import {
  listToIndexedMap,
} from '@leveris/library-utils/immutableUtils'
import {
  getInitialApiState,
  getRequestingApiState,
  getLoadedApiState,
  getErrorApiState,
} from '@leveris/library-utils/reducer'

import * as constants from './constants'
import reducer from './reducer'

describe('@leveris/library-codelists/reducer', () => {
  const initialState = fromJS({
    lists: {},
    queue: {},
  })
  const state = Map()

  const data = [
    {
      code: 'test',
      description: 'aaa',
    },
  ]

  const pathName = '/api/test/!getNames'

  const requestingState = fromJS({
    lists: {
      [pathName]: {
        apiState: getRequestingApiState(state),
      },
    },
    queue: {
      [pathName]: true,
    },
  })

  const errorState = fromJS({
    lists: {
      [pathName]: {
        apiState: getErrorApiState(state),
      },
    },
    queue: {
      [pathName]: true,
    },
  })

  it('should receive request action', () => {
    const action = {
      type: constants.LIB_GET_CODELIST_REQUEST,
      name: pathName,
    }
    expect(reducer(initialState, action)).toEqual(fromJS(requestingState))
  })
  it('should receive success action', () => {
    const action = {
      type: constants.LIB_GET_CODELIST_SUCCESS,
      name: pathName,
      payload: {
        data,
      },
    }
    expect(reducer(requestingState, action)).toEqual(fromJS({
      lists: {
        [pathName]: {
          apiState: getLoadedApiState(state),
          data: listToIndexedMap(fromJS(data), 'code', OrderedMap()),
        },
      },
      queue: {},
    }
    ))
  })
  it('should receive error action', () => {
    const action = {
      type: constants.LIB_GET_CODELIST_ERROR,
      name: pathName,
    }
    expect(reducer(requestingState, action)).toEqual(fromJS(errorState))
  })
  it('should receive reset action', () => {
    const action = {
      type: constants.LIB_GET_CODELIST_RESET,
      name: pathName,
    }
    expect(reducer(initialState, action)).toEqual(fromJS({
      lists: {
        [pathName]: {
          apiState: getInitialApiState(),
          data: undefined,
        },
      },
      queue: {},
    }
    ))
  })
})
