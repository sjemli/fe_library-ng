/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import TabsStepper from './TabsStepper.jsx'

describe('<TabsStepper />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<TabsStepper />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with test step tabs', () => {
      const wrapper = shallow(<TabsStepper steps={[
        {
          name: 'step1',
          title: 'Step 1',
          description: 'Description 1',
        },
        {
          name: 'step2',
          title: 'Step 2',
          description: 'Description 2',
        },
        {
          name: 'step3',
          title: 'Step 3',
          description: 'Description 3',
        },
        {
          name: 'step4',
          title: 'Step 4',
          description: 'Description 4',
        },
      ]}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
