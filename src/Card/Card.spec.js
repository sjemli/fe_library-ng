/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Card from './Card'

// const testText = 'some text'
// const title = 'some text in title'

describe('<Card />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<Card />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
