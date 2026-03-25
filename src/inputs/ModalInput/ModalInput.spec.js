/* global expect */
import React from 'react'
import { Provider } from 'react-redux'
import {
  combineReducers,
  createStore,
} from 'redux'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import {
  reducer,
  REDUCER_NAME,
} from '@leveris/library-modal'

import ModalInput from './ModalInput'

const store = createStore(combineReducers({
  library: combineReducers({
    [REDUCER_NAME]: reducer,
  }),
}))

describe('<ModalInput />', () => {
  it('component should be rendered without props', () => {
    const wrapper = shallow(
      <Provider store={store}>
        <ModalInput />
      </Provider>
    )
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
