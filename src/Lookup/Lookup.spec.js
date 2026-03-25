/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Lookup from './Lookup'

describe('<Lookup />', () => {
  describe('render()', () => {
    it('should be rendered', () => {
      const component = (
        <Lookup
          getItemValue={() => {}}
          renderItem={() => {}}
          label={'label'}
          items={[]}
        />
      )
      const wrapper = shallow(component)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
