/* global expect */
import React from 'react'
import { shallow } from 'enzyme'

import { MoneyModel } from './MoneyModel'

describe.skip('MoneyModel', () => {

  var className = 'test-class'

  test('props test', () => {
    const wrapper = shallow(
      <MoneyModel
        inputName="name"
        inputClassName={className}
      />
    )
    expect(wrapper.hasClass(className)).toBe(true)
  })
})
