/* global expect, jest */
import React from 'react'
import { shallow, mount } from 'enzyme'
import toJson from 'enzyme-to-json'

import Iban from './Iban'

const unformattedIban = 'nonformattediban'
const formattedIban = 'NONF ORMA TTED IBAN'
const newIbanValue = 'new formatted iban'
const newFormattedIbanValue = 'NEWF ORMA TTED IBAN'
const defaultFormComponent = (
  <Iban
    inputName="ibanInput"
    formProps={{
      initialValue: unformattedIban,
    }}
  />
)

describe('<Iban />', () => {
  describe('render()', () => {
    it('should component be rendered without props', () => {
      const wrapper = shallow(<Iban />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should component be rendered with value - shallow', () => {
      const wrapper = shallow(<Iban value={unformattedIban} />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('Input').props().value).toBe(unformattedIban)
    })
    it('should component be rendered with value - mount', () => {
      const wrapper = mount(<Iban defaultValue={unformattedIban} />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('input').getDOMNode().value).toBe(formattedIban)
    })
    it.skip('should component change event', () => {
      const mockChangeHandler = jest.fn()
      const mountWrapper = mount(<Iban onChange={mockChangeHandler} defaultValue="defaultValue" />)
      const inputWrapper = mountWrapper.find('input')

      inputWrapper.simulate('change', { target: { value: unformattedIban } })
      expect(mockChangeHandler.mock.calls.length).toEqual(1)
      expect(inputWrapper.getDOMNode().value).toBe(formattedIban)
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
        formProps: {
          onChange: mockChangeHandler,
        },
      })

      mountedInput.simulate('change', { target: { value: newIbanValue } })
      expect(mockChangeHandler.mock.calls.length).toEqual(1)
      expect(mountedInput.getDOMNode().value).toBe(newFormattedIbanValue)

    })

    it('input element should have value given via formProps initialValue', () => {
      const mountWrapper = mount(defaultFormComponent)
      const mountedInput = mountWrapper.find('input')

      expect(mountedInput.getDOMNode().value).toBe(formattedIban) // formatted
    })
  })
})
