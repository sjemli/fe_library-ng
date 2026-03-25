/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import ModalBoxContainer from './ModalBoxContainer'

describe('<ModalBoxContainer />', () => {
  let wrapper
  beforeEach(() => {
    wrapper = shallow(<ModalBoxContainer />)
  })
  describe('render', () => {
    it('should be render with required props only', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
