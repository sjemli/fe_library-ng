/* global expect, jest */
import { fromJS } from 'immutable'

import {
  FORM_REDUCER_LOCATION,
  submitForm,
  getFormState,
  getFormFieldValue,
  getFormStatus,
  getFormInputNames,
} from './forms'

const resducerParts = FORM_REDUCER_LOCATION.split('.')
const mockState = {
  [resducerParts[0]]: {
    [resducerParts[1]]: fromJS({
      forms: {
        Idaho: {
          fields: {
            collaborative: {
              inputName: 'collaborative',
              value: '34ba3170-9bbf-4201-97ab-8ef2b9007580',
            },
            Chair: {
              inputName: 'Chair',
              value: 'override Hat Distributed',
            },
            Practical: {
              inputName: 'Practical',
              value: true,
            },
          },
        },
        Buckinghamshire: {
          dirty: false,
          error: fromJS({ name: 'test' }),
          formName: 'Buckinghamshire',
          submitting: false,
          touched: false,
          valid: true,
          fields: {
            Fantastic: {
              value: '34ba3170-9bbf-4201-97ab-8ef2b9007580',
            },
            transitional: {
              value: 'override Hat Distributed',
            },
            B2C: {
              value: true,
            },
          },
        },
      },
    }),
  },
}

describe('@leveris/library-utils/formatting', () => {
  describe('submitForm', () => {
    it('should be without param', () => {
      expect(submitForm()).toBeUndefined()
    })
    it('should be with formRef param', () => {
      const mockFn = jest.fn()
      const mockFormRef = {
        wrappedInstance: {
          submitForm: mockFn,
        },
      }
      submitForm(mockFormRef)
      expect(mockFn.mock.calls.length).toEqual(0)
      setTimeout(() => {
        expect(mockFn.mock.calls.length).toEqual(1)
      }, 0)
    })
  })
  describe('getFormState', () => {
    it('should be return forms state', () => {
      expect(getFormState(mockState)).toBeDefined()
      expect(getFormState({})).toBeUndefined()
      expect(getFormState()).toBeUndefined()
    })
  })
  describe('getFormFieldValue', () => {
    it('should be return value', () => {
      expect(getFormFieldValue(mockState, 'Buckinghamshire', 'transitional'))
        .toEqual('override Hat Distributed')
      expect(getFormFieldValue(mockState, 'Idaho', 'Practical'))
        .toBeTruthy()
    })
    it('should be not found', () => {
      expect(getFormFieldValue(mockState, 'e-business', 'transitionxal'))
        .toBeUndefined()
      expect(getFormFieldValue(mockState, 'Buckinghamshire', 'Views'))
        .toBeUndefined()
      expect(getFormFieldValue({}, 'Buckinghamshire', 'transitional'))
        .toBeUndefined()
      expect(getFormFieldValue(mockState, undefined, 'transitional'))
        .toBeUndefined()
      expect(getFormFieldValue(mockState, 'Buckinghamshire'))
        .toBeUndefined()
      expect(getFormFieldValue())
        .toBeUndefined()
    })
  })
  describe('getFormStatus', () => {
    it('should find form status', () => {
      expect(getFormStatus(mockState, 'Idaho')).toEqual({
        dirty: undefined,
        error: false,
        fieldsValid: {
          Chair: true,
          Practical: true,
          collaborative: true,
        },
        formName: undefined,
        submitting: undefined,
        touched: undefined,
        valid: undefined,
        values: {
          Chair: 'override Hat Distributed',
          Practical: true,
          collaborative: '34ba3170-9bbf-4201-97ab-8ef2b9007580',
        },
      })
      expect(getFormStatus(mockState, 'Buckinghamshire')).toEqual({
        dirty: false,
        error: {
          name: 'test',
        },
        fieldsValid: {
          B2C: true,
          Fantastic: true,
          transitional: true,
        },
        formName: undefined,
        submitting: false,
        touched: false,
        valid: true,
        values: {
          B2C: true,
          Fantastic: '34ba3170-9bbf-4201-97ab-8ef2b9007580',
          transitional: 'override Hat Distributed',
        },
      })
    })
    it('should be empty', () => {
      expect(getFormStatus()).toBeUndefined()
      expect(getFormStatus(mockState)).toBeUndefined()
      expect(getFormStatus(mockState, 'test')).toBeUndefined()
    })
  })
  describe('getFormInputNames', () => {
    it('should get input names', () => {
      expect(getFormInputNames(mockState, 'Buckinghamshire')).toEqual([
        '',
        '',
        '',
      ])
      expect(getFormInputNames(mockState, 'Idaho')).toEqual([
        'collaborative',
        'Chair',
        'Practical',
      ])
    })
    it('should be empty param', () => {
      expect(getFormInputNames(mockState, 'test')).toEqual([])
      expect(getFormInputNames(mockState)).toEqual([])
      expect(getFormInputNames()).toEqual([])
    })
  })
})
