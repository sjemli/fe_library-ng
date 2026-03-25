/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Tabs from './Tabs'

describe('<Tabs />', () => {
  describe('render()', () => {
    it('should be rendered with no tabs', () => {
      const wrapper = shallow(<Tabs />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be rendered with some tabs', () => {
      const wrapper = shallow(
        <Tabs
          tabs={[
            {
              id: 'test_1',
              label: 'Test 1',
            },
            {
              id: 'test_2',
              label: 'Test 2',
              badge: 'test badge',
            },
            {
              id: 'test_3',
              label: 'Test 3',
              default: true,
            },
          ]}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
