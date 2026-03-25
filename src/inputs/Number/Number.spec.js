/* global expect, jest */
import React from 'react'
import { shallow, mount } from 'enzyme'
import toJson from 'enzyme-to-json'

import Number from './Number'

const testValue = '12.2'
const newTestValue = '12,2'
const defaultFormComponent = (
  <Number
    formProps={{
      value: testValue,
    }}
  />
)

describe('<Number />', () => {
  describe('render()', () => {
    it('should component be rendered without props', () => {
      const wrapper = shallow(<Number />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should component be rendered with value - shallow', () => {
      const wrapper = shallow(<Number value={testValue} />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('Input').props().value).toBe(newTestValue)
    })
    it('should component be rendered with value - mount', () => {
      const wrapper = mount(<Number value={testValue} />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('Input').props().value).toBe(newTestValue)
      expect(wrapper.find('input').props().value).toBe(newTestValue)
    })
    it('should component be rendered with value and different decimal point - shallow', () => {
      const wrapper = shallow(<Number value={testValue} decimalPoint="." />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('Input').props().value).toBe(testValue)
    })
    it('should component change event', () => {
      const mockChangeHandler = jest.fn()
      const mountWrapper = mount(<Number value={testValue} onChange={mockChangeHandler} />)
      const inputWrapper = mountWrapper.find('input')
      inputWrapper.simulate('change', { target: { value: newTestValue } })
      expect(mockChangeHandler.mock.calls.length).toEqual(1)
    })
    it('should component be rendered with symbol', () => {
      const wrapper = shallow(<Number symbol={'$'} />)
      expect(wrapper.find('Input').props().inputClassName)
        .toEqual(expect.stringMatching('inputs-number__input_has-symbol'))
    })
  })

  describe('With formProps', () => {
    let mockChangeHandler

    beforeEach(() => {
      mockChangeHandler = jest.fn()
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
  })
})
