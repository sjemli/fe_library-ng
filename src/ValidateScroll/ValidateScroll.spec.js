/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { HAS_ERROR_CLASS_NAME } from '@leveris/library-common/constants/input'
import ValidateScroll from './ValidateScroll'

describe('<ValidateScroll />', () => {
  let wrapper = undefined

  beforeEach(() => {
    wrapper = shallow(
      <ValidateScroll>
        <div className="input">
          <input className="input__element" />
        </div>
        <div className="input">
          <input className="input__element" />
        </div>
        <div className="input">
          <input className="input__element" />
        </div>
        <div className="input">
          <input className="input__element" />
        </div>
        <div className={`input ${HAS_ERROR_CLASS_NAME}`}>
          <input className="input__element" />
        </div>
        <div className="input">
          <input className="input__element" />
        </div>
      </ValidateScroll>
    )
  })
  describe('render()', () => {
    it('should render component with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
