/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import WidgetZeroHeightGroup from './WidgetZeroHeightGroup'

describe('<WidgetZeroHeightGroup />', () => {
  it('component should be rendered without props', () => {
    const wrapper = shallow(<WidgetZeroHeightGroup />)
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
