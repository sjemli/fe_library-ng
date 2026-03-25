/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Icon from './Icon'

describe('@leveris/library-icon', () => {
  describe('render()', () => {
    let wrapper = undefined
    beforeEach(() => {
      wrapper = shallow(<Icon icon={Icon.ICONS.EMAIL} />)
    })
    it('should be render without props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    Object.keys(Icon.ICONS).forEach(key => {
      const icon = Icon.ICONS[key]
      describe(`Icon.ICONS.${key}`, () => {
        it('should be render', () => {
          wrapper.setProps({
            icon,
          })
          expect(toJson(wrapper)).toMatchSnapshot()
        })

        Object.keys(Icon.SIZES).forEach(key => {
          const size = Icon.SIZES[key]
          it(`should be render with size Icon.ICONS.${size}`, () => {
            wrapper.setProps({
              icon,
              size,
            })
            expect(toJson(wrapper)).toMatchSnapshot()
          })
        })
      })

    })

    it('should be used modifier', () => {
      wrapper.setProps({
        modifiers: Icon.MODIFIERS.BUTTON,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        modifiers: [ Icon.MODIFIERS.BUTTON ],
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be render without hover', () => {
      wrapper.setProps({
        noHover: true,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be render disabled', () => {
      wrapper.setProps({
        disabled: true,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be render verified', () => {
      wrapper.setProps({
        verified: true,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be render not verified', () => {
      wrapper.setProps({
        notVerified: true,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be render failed', () => {
      wrapper.setProps({
        failed: true,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
