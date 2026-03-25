/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { RADIO_OPTIONS } from '@leveris/library-common/constants/input'

import Radio, { baseClassName } from './Radio'

const id = '123456789'

describe('<Radio />', () => {
  describe('render()', () => {
    it('should component be rendered without props', () => {
      const wrapper = shallow(
        <Radio
          id={id}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render with SIMPLE option className', () => {
      const className = RADIO_OPTIONS.SIMPLE
      const wrapper = shallow(
        <Radio
          id={id}
          option={className}
        />
      )
      expect(wrapper.hasClass(`${baseClassName}_${className}`)).toBe(true)
    })
    it('should render with SIMPLE option className(no option prop)', () => {
      const className = RADIO_OPTIONS.SIMPLE
      const wrapper = shallow(
        <Radio
          id={id}
        />
      )
      expect(wrapper.hasClass(`${baseClassName}_${className}`)).toBe(true)
    })

    it('should render with BUTTON option className', () => {
      const className = RADIO_OPTIONS.BUTTON
      const wrapper = shallow(
        <Radio
          id={id}
          option={className}
        />
      )
      expect(wrapper.hasClass(`${baseClassName}_${className}`)).toBe(true)
    })
    it('should render with label and value', () => {
      const label = 'testLabel'
      const value = '123'
      const wrapper = shallow(
        <Radio
          id={id}
          label={label}
          value={value}
        />
      )
      expect(wrapper.find(`.${baseClassName}__label`).text()).toEqual(label)
      expect(wrapper.find('input').props().value).toBe(value)
    })
  })
})
