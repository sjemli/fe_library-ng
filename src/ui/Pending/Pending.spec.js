/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Pending from './Pending'

describe('<Pending />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<Pending />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
