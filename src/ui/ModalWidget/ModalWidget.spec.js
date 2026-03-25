/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import ModalWidget from './ModalWidget'

describe('<ModalWidget />', () => {
  let wrapper
  beforeEach(() => {
    wrapper = shallow(<ModalWidget />)
  })
  describe('render', () => {
    it('should be render with required props only', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be render with changed className', () => {
      wrapper.setProps({
        className: 'test-class',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be render with changed modifier', () => {
      wrapper.setProps({
        modifiers: [ ModalWidget.MODAL_WIDTH_MODIFIER.XL ],
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
