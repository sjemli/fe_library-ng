/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { FormattedFormText } from './FormattedFormText'

describe('@leveris/library-formatted-form-text', () => {
  describe('render', () => {
    let wrapper
    beforeEach(() => {
      wrapper = shallow(
        <FormattedFormText
          label="Label"
        />
      )
    })
    it('should be render with required props only', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        label: (<span>{'Label'}</span>),
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        label: (false),
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be set initialValue', () => {
      wrapper.setProps({
        initialValue: 'Value',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        initialValue: <span>{'Value'}</span>,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        initialValue: undefined,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be set value', () => {
      wrapper.setProps({
        value: 'Value',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        value: <span>{'Value'}</span>,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        value: undefined,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be render initialValue or value', () => {
      wrapper.setProps({
        value: 'Value',
        initialValue: 'initialValue',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        value: <span>{'Value'}</span>,
        initialValue: <span>{'initialValue'}</span>,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        value: undefined,
        initialValue: undefined,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be render use own className', () => {
      wrapper.setProps({
        className: 'my-own-class-name',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        className: 'my-own-class-name',
        value: <span>{'Value'}</span>,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        className: 'my-own-class-name',
        initialValue: 'initialValue',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
