/* global expect */
import { List, fromJS } from 'immutable'

import { createBem } from '@leveris/library-utils/bem'

import { smartPaymentPrepareFormFields } from './utils'

import {
  TEST_BLOCK_NAME,
  TEST_FORM,
  EXPECTED_BLUEPRINT,
} from './testConstants'

const nullData = List()
const nullBluePrint = {}
const mapping = {}
// eslint-disable-next-line
const emptyBemFunction = () => void 0
const messageNullOption = '(Select)'
const bemFunction = createBem(TEST_BLOCK_NAME)

describe('@leveris/library-smart-payment/utils - smartPaymentPrepareFormFields', () => {
  describe('smartPaymentPrepareFormFields', () => {
    it('create empty bluePrint', () => {
      expect(smartPaymentPrepareFormFields(
        nullData,
        mapping,
        emptyBemFunction,
        messageNullOption,
      )).toEqual(nullBluePrint)
    })

    it('create bluePrint', () => {
      expect(smartPaymentPrepareFormFields(
        fromJS(TEST_FORM),
        mapping,
        bemFunction,
        messageNullOption,
      )).toEqual(EXPECTED_BLUEPRINT)
    })
  })
})
