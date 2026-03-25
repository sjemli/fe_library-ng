/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'
import { Provider } from 'react-redux'
import {
  combineReducers,
  createStore,
} from 'redux'

import {
  reducer,
  REDUCER_NAME,
} from '@leveris/library-modal'

import CheckboxTree from './CheckboxTree'

import {
  COLOR_MODIFIERS,
} from './constants'

const store = createStore(combineReducers({
  library: combineReducers({
    [REDUCER_NAME]: reducer,
  }),
}))

describe('<CheckboxTree />', () => {
  it('component should be rendered without props', () => {
    const wrapper = shallow(
      <Provider store={store}>
        <CheckboxTree />
      </Provider>
    )
    expect(toJson(wrapper)).toMatchSnapshot()
  })

  it('component should be rendered with tree structure', () => {
    const wrapper = shallow(
      <Provider store={store}>
        <CheckboxTree
          structureTree={{
            id: 'identifier',
            label: 'some label',
            description: 'some description',
            modifiers: [
              COLOR_MODIFIERS.ALERT,
            ],
            children: [
              {
                id: 'children identifier',
                label: 'children some label',
                description: 'children some description',
                modifiers: [
                  COLOR_MODIFIERS.ALERT,
                ],
              },
            ],
          }}
        />
      </Provider>
    )
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
