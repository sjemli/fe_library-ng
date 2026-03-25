/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import FormattedInterval from './FormattedInterval'

describe('@leveris/library-forrmatted-interval/FormattedInterval', () => {
  let wrapper
  beforeEach(() => {
    wrapper = shallow(
      <FormattedInterval
        from={(
          <span>{'3.40'}</span>
        )}
        to={(
          <span>{'5.40'}</span>
        )}
      />
    )
  })
  describe('render', () => {
    it('should be render with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be changed className', () => {
      wrapper.setProps({
        className: 'test-classes',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be change tagName', () => {
      wrapper.setProps({
        tagName: 'div',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
