/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import IconText from './IconText'

describe('@leveris/library-ui-icon-text', () => {
  describe('render()', () => {
    let wrapper = undefined
    beforeEach(() => {
      wrapper = shallow(<IconText icon={IconText.ICONS.EMAIL} />)
    })

    it('should be render only with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('shuld be render with children', () => {
      const wrapper = shallow(
        <IconText icon={IconText.ICONS.EMAIL}>
          <div>{'Hello world'}</div>
        </IconText>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be change className', () => {
      wrapper.setProps({
        className: 'some-test-class-name',
      })

      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be change iconClassName', () => {
      wrapper.setProps({
        iconClassName: 'some-test-icon-class-name',
      })

      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be Icon render with overlay', () => {
      wrapper.setProps({
        verified: true,
      })

      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('Icon').props().verified).toBeTruthy()
    })
  })
})
