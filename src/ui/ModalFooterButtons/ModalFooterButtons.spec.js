/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import FooterButtons from '@leveris/library-footer-buttons'
import ModalFooterButtons from './ModalFooterButtons.jsx'

describe('<ModalFooterButtons />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<ModalFooterButtons />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render footer buttons', () => {
      const wrapper = shallow(<ModalFooterButtons />)
      const footerButtonsWrapper = wrapper.find(FooterButtons)
      expect(footerButtonsWrapper).toHaveLength(1)
      expect(footerButtonsWrapper.prop('className')).toEqual('modal-footer-buttons')
    })
  })
})
