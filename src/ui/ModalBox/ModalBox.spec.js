/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import ModalBox from './ModalBox'

describe('<ModalBox />', () => {
  let wrapper
  beforeEach(() => {
    wrapper = shallow(<ModalBox />)
  })
  describe('render', () => {
    it('should be render only with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be change title', () => {
      wrapper.setProps({
        title: 'Test',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        title: <span>{'Test'}</span>,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should change className', () => {
      wrapper.setProps({
        className: 'test-class',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should change header className', () => {
      wrapper.setProps({
        headingClassName: 'test-class',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should change modifier', () => {
      wrapper.setProps({
        modifiers: ModalBox.SIZES.XL,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
