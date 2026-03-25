/* global expect, jest */
import React from 'react'
import { shallow, mount } from 'enzyme'
import toJson from 'enzyme-to-json'

import Input from './Input'

const testValue = 'test-value'
const newTestValue = 'new value'
const defaultFormComponent = (
  <Input
    formProps={{
      value: testValue,
    }}
  />
)

describe('<Input />', () => {
  describe('render()', () => {
    it('should component be rendered without props', () => {
      const wrapper = shallow(<Input />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('With formProps', () => {
    let wrapper
    let mockChangeHandler

    beforeEach(() => {
      wrapper = shallow(defaultFormComponent)
      mockChangeHandler = jest.fn()
    })

    it('Pass value to InputElement via formProsp', () => {
      const inputProps = wrapper.find('InputElement').props()
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(inputProps.formProps.value).toBe(testValue)
    })
    it('InputElement change event change value', () => {
      wrapper.setProps({
        onChange: mockChangeHandler,
      })
      const inputElement = wrapper.find('InputElement')
      inputElement.simulate('change', { target: { value: newTestValue } })
      expect(mockChangeHandler.mock.calls.length).toEqual(1)
    })
    it('HTML input element - change event change value', () => {
      const mountWrapper = mount(defaultFormComponent)
      const mountedInput = mountWrapper.find('input')

      mountWrapper.setProps({
        onChange: mockChangeHandler, // first call
        formProps: {
          onChange: mockChangeHandler, // second call
        },
      })

      mountedInput.simulate('change', { target: { value: newTestValue } })
      expect(mockChangeHandler.mock.calls.length).toEqual(2)
    })
    it('change value via formProps', () => {
      const mountWrapper = mount(defaultFormComponent)

      mountWrapper.setProps({
        formProps: {
          value: newTestValue,
        },
      })
      const mountedInput = mountWrapper.find('input')
      const inputProps = mountedInput.props()
      expect(inputProps.value).toBe(newTestValue)
      expect(mountedInput.instance().value).toBe(newTestValue)
    })

    it('input element should have value given via formProps', () => {
      const mountWrapper = mount(defaultFormComponent)
      const mountedInput = mountWrapper.find('input')
      const inputProps = mountedInput.props()

      expect(inputProps.value).toBe(testValue)
      expect(mountedInput.instance().value).toBe(testValue)
    })

  })
})
