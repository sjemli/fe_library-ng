/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import ModalWidgetFooterButtons from './ModalWidgetFooterButtons'

describe('<ModalWidgetFooterButtons />', () => {
  let wrapper
  beforeEach(() => {
    wrapper = shallow(<ModalWidgetFooterButtons />)
  })
  describe('render', () => {
    it('should be render only with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
