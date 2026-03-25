/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import FormattedPeriod from './FormattedPeriod'
describe('@leveris/library-formatted-period', () => {

  describe('render', () => {
    let wrapper
    beforeEach(() => {
      wrapper = shallow(
        <FormattedPeriod />
      )
    })
    it('should be rendered with required props only', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should show 8 months in span', () => {
      wrapper.setProps({
        period: 8,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should show 1 year in span', () => {
      wrapper.setProps({
        period: '12',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should show 1 year and 3 months in span', () => {
      wrapper.setProps({
        period: 15,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should show 1 year and 3 months in h1', () => {
      wrapper.setProps({
        period: '15',
        tagName: 'h1',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
