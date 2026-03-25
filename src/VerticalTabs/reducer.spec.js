/* global expect */
import { Map, fromJS } from 'immutable'

import * as constants from './constants'
import reducer from './reducer'

describe('@leveris/library-vertical-tabs/reducer', () => {
  let inititalState = undefined
  let state = undefined
  beforeEach(() => {
    inititalState = Map({})
    state = fromJS({
      'group1': {
        tabs: [
          'tab1',
          'tab2',
        ],
        'active': 'tab1',
      },
      'group2': {
        tabs: [
          'tab1',
          'tab2',
          'tab3',
        ],
        'active': 'tab2',
      },
    })
  })
  it('should recive initial state', () => {
    expect(reducer(undefined, {})).toEqual(inititalState)
  })
  it('should recive reset tabs action', () => {
    const action = {
      type: constants.VERTICAL_TABS_RESET,
    }
    expect(reducer(state, action)).toEqual(inititalState)
  })
  it('should recive reset tabs action', () => {
    const action = {
      type: constants.VERTICAL_TABS_RESET_TABS_GROUP,
      groupName: 'group1',
    }
    expect(reducer(state, action)).toEqual(state.setIn(['group1', 'active'], undefined))
  })
  it('should recive vertical tabs update tabs group action', () => {
    const action = {
      type: constants.VERTICAL_TABS_UPDATE_TABS_GROUP,
      groupName: 'group1',
      tabs: [
        'tab1',
        'tab2',
        'tab3',
      ],
    }
    expect(reducer(state, action)).toEqual(state.setIn(['group1', 'tabs'], [
      'tab1',
      'tab2',
      'tab3',
    ]))
  })
  it('should recive vertical tabs remove tabs group action', () => {
    const action = {
      type: constants.VERTICAL_TABS_REMOVE_TABS_GROUP,
      groupName: 'group2',
    }
    expect(reducer(state, action)).toEqual(state.delete('group2'))
  })
  it('should recive vertical tabs set active tab action', () => {
    const action = {
      type: constants.VERTICAL_TABS_SET_ACTIVE_TAB,
      groupName: 'group2',
      active: 'tab2',
    }
    expect(reducer(state, action)).toEqual(state.setIn(['group2', 'active'], 'tab2'))
  })
})
