/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import AccessDenied from './AccessDenied'

describe('<AccessDenied />', () => {
  describe('render()', () => {
    it('should be rendered', () => {
      const wrapper = shallow(<AccessDenied />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
