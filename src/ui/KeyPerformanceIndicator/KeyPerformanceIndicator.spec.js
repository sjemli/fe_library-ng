/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import KeyPerformanceIndicator from './KeyPerformanceIndicator'

describe('@leveris/library-ui-key-performance-indicator', () => {
  describe('render()', () => {
    let wrapper = undefined
    beforeEach(() => {
      wrapper = shallow(<KeyPerformanceIndicator />)
    })
    it('should be render without props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be render with title and value', () => {
      wrapper.setProps({
        title: <span>{'Title'}</span>,
        value: 'value',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be render with aditional value', () => {
      wrapper.setProps({
        title: <span>{'Title'}</span>,
        value: 'value',
        additionalValue: <span>{'additionalValue'}</span>,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be add own className', () => {
      wrapper.setProps({
        title: <span>{'Title'}</span>,
        value: 'value',
        additionalValue: <span>{'additionalValue'}</span>,
        className: 'own-class-name',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
