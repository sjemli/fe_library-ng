/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import NotFoundPage from './NotFoundPage'

describe('<NotFoundPage />', () => {
  describe('render()', () => {
    it('should be rendered', () => {
      const wrapper = shallow(<NotFoundPage />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
