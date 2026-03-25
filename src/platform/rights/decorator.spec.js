/* global expect */
import React from 'react'
import { mount } from 'enzyme'
import configureMockStore from 'redux-mock-store'
import { fromJS } from 'immutable'
import { Provider } from 'react-redux'

import {
  injectRights,
} from './decorator'

const mockStore = configureMockStore()
const store = mockStore({
  root: {
    'platform-rights': fromJS({
      requesting: false,
      loaded: true,
      error: false,
      data: {
        'TEST-SERVICE': [
          'TEST_WRITE',
          'TEST_READ',
        ],
      },
    }),
  },
})

/**
 * Test component
 * @return {ReactElement}
 */
const ComponetToDecorate = () => (<div />)

describe('Decorator', () => {
  it('should return decorated component', () => {
    const DecoratedComponent = injectRights(ComponetToDecorate)
    const wrapper = mount(
      <Provider store={store}>
        <DecoratedComponent />
      </Provider>
    )
    const hasRights = wrapper.find(ComponetToDecorate).prop('hasRights')
    expect(typeof hasRights).toBe('function')
  })

  it('should call hasRights', () => {
    const DecoratedComponent = injectRights(ComponetToDecorate)
    const wrapper = mount(
      <Provider store={store}>
        <DecoratedComponent />
      </Provider>
    )
    const hasRights = wrapper.find(ComponetToDecorate).prop('hasRights')

    expect(hasRights('no right')).toBe(false)
    expect(hasRights('TEST-SERVICE', 'no way')).toBe(false)
    expect(hasRights('TEST-SERVICE', 'TEST_WRITE')).toBe(true)
    expect(hasRights('TEST-SERVICE', 'TEST_READ')).toBe(true)
  })
})
