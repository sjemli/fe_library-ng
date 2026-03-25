/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import SectionHeader from './SectionHeader.jsx'

describe('<SectionHeader />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<SectionHeader label={'Label'} />)
      expect(toJson(wrapper)).toMatchSnapshot(`      
      <div
        className="lib-section-header"
      >
        <h4>
          Label
        </h4>
        <Line />
      </div>`)
    })
  })
})
