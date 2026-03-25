/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'
import { Map } from 'immutable'

import { ModalDeleteConfirmation } from './ModalDeleteConfirmation'

const confirmId = 'test-confirmation-modal'
const hideModal = jest.fn()
const confirm = jest.fn()

describe('<ModalDeleteConfirmation />', () => {
  describe('render', () => {
    let wrapper
    beforeEach(() => {
      wrapper = shallow(
        <ModalDeleteConfirmation
          id={confirmId}
          hideModal={hideModal}
        />
      )
    })
    it('should render only with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render with others props', () => {
      wrapper.setProps({
        confirmHandler: confirm,
        className: 'test',
        titleClassName: 'test-title',
        titleMessage: {
          id: 'test.title',
          defaultMessage: 'test title',
        },
        confirmMessage: {
          id: 'test.comnfirm',
          defaultMessage: 'test confirm',
        },
        cancelMessage: {
          id: 'test.cancel',
          defaultMessage: 'test cancel',
        },
      })

      expect(toJson(wrapper)).toMatchSnapshot()

      wrapper.setProps({
        confirmationModal: Map({ data: {} }),
      })

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
