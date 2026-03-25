/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import AvatarPlaceholder from './AvatarPlaceholder'

describe('@leveris/library-ui-avatar-placeholder', () => {
  describe('render', () => {
    let wrapper
    beforeEach(() => {
      wrapper = shallow(
        <AvatarPlaceholder
          placeholder={AvatarPlaceholder.PLACEHOLDERS.M}
        />
      )
    })
    it('should be render with reguired props only', () => {
      Object.values(AvatarPlaceholder.PLACEHOLDERS).forEach(placeholder => {
        wrapper.setProps({
          placeholder,
        })
        expect(toJson(wrapper)).toMatchSnapshot()
      })
    })
    it('should be set others props', () => {
      wrapper.setProps({
        className: 'test',
        tagName: 'span',
        size: AvatarPlaceholder.SIZES.S,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
