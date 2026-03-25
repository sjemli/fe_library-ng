/* global expect */
import { Map } from 'immutable'

import * as constants from './constants'
import reducer from './reducer'

describe('@leveris/library-navigation-dropdown/reducer', () => {
  let initialState = undefined
  beforeEach(() => {
    initialState = Map({
      open: Map(),
      active: Map(),
      titles: Map(),
    })
  })
  it('should recive initial state', () => {
    expect(reducer(undefined, {})).toEqual(initialState)
  })
  it('should set dropdown open', () => {
    const action = {
      type: constants.NAVIGATION_DROPDOWN_OPEN,
      dropdownId: 'test',
    }
    const nextState = Map({
      open: Map({
        test: true,
      }),
      active: Map(),
      titles: Map(),
    })
    expect(reducer(initialState, action)).toEqual(nextState)
  })
  it('should set dropdown close', () => {
    const action = {
      type: constants.NAVIGATION_DROPDOWN_CLOSE,
      dropdownId: 'test',
    }
    const prevState = Map({
      open: Map({
        test: true,
      }),
      active: Map(),
      titles: Map(),
    })
    expect(reducer(prevState, action)).toEqual(initialState)
  })
  it('should set active item', () => {
    const action = {
      type: constants.NAVIGATION_DROPDOWN_SET_ACTIVE,
      dropdownId: 'testDropdownId',
      itemId: 'testItemId',
    }
    const nextState = Map({
      open: Map(),
      active: Map({
        testDropdownId: 'testItemId',
      }),
      titles: Map(),
    })
    expect(reducer(initialState, action)).toEqual(nextState)
  })
  it('should set title', () => {
    const action = {
      type: constants.NAVIGATION_DROPDOWN_SET_TITLE,
      dropdownId: 'testDropdownId',
      title: 'testTitle',
    }
    const nextState = Map({
      open: Map(),
      active: Map(),
      titles: Map({
        testDropdownId: 'testTitle',
      }),
    })
    expect(reducer(initialState, action)).toEqual(nextState)
  })
})
