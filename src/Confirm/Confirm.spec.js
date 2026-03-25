/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { Confirm } from './Confirm'

const confirmId = 'test-confirmation-modal'

describe('<Confirm />', () => {
  describe('render', () => {
    let wrapper
    beforeEach(() => {
      wrapper = shallow(
        <Confirm
          id={confirmId}
        />
      )
    })
    it('should render only with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render with others props', () => {
      wrapper.setProps({
        size: Confirm.SIZES.BIG,
        dismissButton: false,
        hideFooterButtons: true,
      })

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
