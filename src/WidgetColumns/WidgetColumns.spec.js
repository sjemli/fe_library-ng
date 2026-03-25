/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import WidgetColumns from './WidgetColumns'

describe('<WidgetColumns />', () => {
  it('component should be rendered without props', () => {
    const wrapper = shallow(<WidgetColumns />)
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
