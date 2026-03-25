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

import SelectPicker from './SelectPicker'

const store = createStore(combineReducers({
  library: combineReducers({
    [REDUCER_NAME]: reducer,
  }),
}))

describe('<SelectPicker />', () => {
  xit('component should be rendered without props', () => {
    const wrapper = shallow(
      <Provider store={store}>
        <SelectPicker />
      </Provider>
    )
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
