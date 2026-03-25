/* global expect, jest */
// import React from 'react'
// import { shallow } from 'enzyme'
// import toJson from 'enzyme-to-json'
import { List, Map } from 'immutable'

import {
  FORM_REDUCER_LOCATION,
} from '@leveris/library-utils/forms'
import {
  MODAL_SHOW,
  MODAL_HIDE,
} from '@leveris/library-modal'

// import {
//   ModalClosingConfirmation,
// } from './ModalClosingConfirmation'
import {
  conditionallyHideModal,
} from './actions'

const dispatch = jest.fn()
const callback = jest.fn()
const parentModalId = 'parentModalId'
const confirmationModalId = 'confirmationModalId'
const dirtyFormName = 'dirtyForm'
const formNames = [dirtyFormName]
/**
 * Create mock state
 * @param {Immutable.List} forms
 * @returns {Object}
 */
const createState = forms => FORM_REDUCER_LOCATION.split('.')
  .reverse()
  .reduce((reduced, current) => {
    return { [current]: reduced }
  }, Map({
    forms,
  }))

describe('conditionallyHideModal', () => {
  describe('with only parent modalId', () => {
    it('should dispatch hideModal with parent id', () => {
      const res = conditionallyHideModal(parentModalId)

      res(dispatch)

      expect(dispatch).toHaveBeenCalledWith({
        type: MODAL_HIDE,
        modalId: parentModalId,
      })
      expect(dispatch).not.toHaveBeenCalledWith({
        type: MODAL_SHOW,
        modalId: confirmationModalId,
      })
    })
  })

  describe('with parent modalId and callback', () => {
    it('should dispatch hideModal and call callback', () => {
      const res = conditionallyHideModal(parentModalId, callback)

      res(dispatch)

      expect(callback).toHaveBeenCalled()
      expect(dispatch).toHaveBeenCalledWith({
        type: MODAL_HIDE,
        modalId: parentModalId,
      })
      expect(dispatch).not.toHaveBeenCalledWith({
        type: MODAL_SHOW,
        modalId: confirmationModalId,
      })
    })
  })

  describe('with all arguments and no dirty forms', () => {
    it('should dispatch hideModal and call callback', () => {
      const forms = List()
      const res = conditionallyHideModal(parentModalId, callback, formNames, confirmationModalId)
      const getState = jest.fn(createState.bind(null, forms))

      res(dispatch, getState)

      expect(callback).toHaveBeenCalled()
      expect(dispatch).toHaveBeenCalledWith({
        type: MODAL_HIDE,
        modalId: parentModalId,
      })
      expect(dispatch).not.toHaveBeenCalledWith({
        type: MODAL_SHOW,
        modalId: confirmationModalId,
      })
    })
  })

  // describe('with all arguments and dirty forms', () => {
  //   it('should dispatch showModal with confirmationModalId and call callback', () => {
  //     const forms = fromJS([{formName: dirtyFormName, dirty: true}])
  //     const res = conditionallyHideModal(parentModalId, callback, formNames, confirmationModalId)
  //     const getState = jest.fn(createState.bind(null, forms))

  //     res(dispatch, getState)

  //     expect(callback).toHaveBeenCalled()
  //     expect(dispatch).not.toHaveBeenCalledWith({
  //       type: MODAL_HIDE,
  //       modalId: parentModalId,
  //     })
  //     expect(dispatch).toHaveBeenCalledWith({
  //       type: MODAL_SHOW,
  //       modalId: confirmationModalId,
  //     })
  //   })
  // })
})
