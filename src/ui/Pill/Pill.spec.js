/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Pill from './Pill'

const testText = 'some text'

describe('<Pill />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<Pill />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with children', () => {
      const wrapper = shallow(
        <Pill>
          <span className="test-text">{testText}</span>
        </Pill>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('.test-text')).toHaveLength(1)
      expect(wrapper.find('.test-text').text()).toBe(testText)
    })
    it('should be rendered with color modifiers', () => {
      const COLOR_MODIFIERS = {
        SUCCESS: 'color-success',
        WARNING: 'color-warning',
        ALERT: 'color-alert',
        PURPLE: 'color-purple',
        INDIGO: 'color-indigo',
        BLACK: 'color-black',
        GREY: 'color-grey',
        DISABLED: 'color-disabled',
      }

      Object.keys(COLOR_MODIFIERS).forEach(key => {
        const wrapper = shallow(
          <Pill modifiers={[Pill.COLOR_MODIFIER[key]]}>
            {key}
          </Pill>
        )
        expect(toJson(wrapper)).toMatchSnapshot()
        expect(wrapper.find('.pill').hasClass(`pill_${COLOR_MODIFIERS[key]}`)).toBeTruthy()
      })
    })

    it('should be rendered with size modifiers', () => {
      const SIZE_MODIFIERS = {
        S: 'size-s',
        M: 'size-m',
        L: 'size-l',
      }

      Object.keys(SIZE_MODIFIERS).forEach(key => {
        const wrapper = shallow(
          <Pill modifiers={[Pill.SIZE_MODIFIER[key]]}>
            {key}
          </Pill>
        )
        expect(toJson(wrapper)).toMatchSnapshot()
        expect(wrapper.find('.pill').hasClass(`pill_${SIZE_MODIFIERS[key]}`)).toBeTruthy()
      })
    })

    it('should be rendered with other modifiers', () => {
      const MODIFIERS = {
        ELLIPSIS: 'ellipsis',
      }

      Object.keys(MODIFIERS).forEach(key => {
        const wrapper = shallow(
          <Pill modifiers={[Pill.MODIFIER[key]]}>
            {key}
          </Pill>
        )
        expect(toJson(wrapper)).toMatchSnapshot()
        expect(wrapper.find('.pill').hasClass(`pill_${MODIFIERS[key]}`)).toBeTruthy()
      })
    })

    it('should be rendered with size and color and other modifiers', () => {
      const wrapper = shallow(
        <Pill
          modifiers={[
            Pill.SIZE_MODIFIER.S,
            Pill.COLOR_MODIFIER.SUCCESS,
            Pill.MODIFIER.ELLIPSIS,
          ]}
        >
          {testText}
        </Pill>
      )

      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('.pill').hasClass('pill_size-s')).toBeTruthy()
      expect(wrapper.find('.pill').hasClass('pill_color-success')).toBeTruthy()
    })
  })
})
