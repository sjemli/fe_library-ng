/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Line from './'

describe('<Line />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<Line />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with className', () => {
      const testClassName = 'test__class_name'
      const wrapper = shallow(<Line className={testClassName} />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find(`.${testClassName}`)).toHaveLength(1)
    })
  })
})
