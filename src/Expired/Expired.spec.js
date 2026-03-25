/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Expired from './Expired'

describe('<Expired />', () => {
  describe('render()', () => {
    it('should be rendered', () => {
      const wrapper = shallow(<Expired />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
