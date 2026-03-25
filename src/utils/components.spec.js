/* global expect */
import React from 'react'
import { fromJS } from 'immutable'

import { EMPTY_VALUE } from '@leveris/library-common/constants/general'

import { API_STATE_NAMES } from './reducer'
import { prefixString } from './common'
import {
  controlRangeValue,
  composeClassName,
  composeModifiersClassName,
  hasChildren,
  mapCodelistToOptions,
  mapCodelistToRadioGroup,
  mapPhoneCodelistToSelect,
  shouldComponentLoadData,
  showOrEmpty,
} from './components'

describe('@leveris/library-utils/components', () => {
  const mockCodeListData = [
    {
      code: 'facilis',
      description: 'rerum quam eligendi',
    },
    {
      code: 'officiis',
      description: 'eaque neque exercitationem',
    },
    {
      code: 'quae',
      description: 'et sequi voluptatem',
    },
    {
      code: 'exercitationem',
      description: 'modi quia dolores',
    },
    {
      code: 'quas',
      description: 'qui recusandae et',
    },
    {
      code: 'velit',
      description: 'aspernatur exercitationem id',
    },
  ]
  describe('controlRangeValue', () => {
    it('should be number in range', () => {
      expect(controlRangeValue(10, 20, 15)).toEqual(15)
      expect(controlRangeValue('10', 20, 11)).toEqual(11)
      expect(controlRangeValue(10, '20', 19)).toEqual(19)
      expect(controlRangeValue(10, 20, '10')).toEqual(10)
      expect(controlRangeValue(10, 20, 20)).toEqual(20)
    })
    it('should be number over range', () => {
      expect(controlRangeValue(10, 20, 25)).toEqual(20)
    })
    it('should be number under range', () => {
      expect(controlRangeValue(10, 20, 2)).toEqual(10)
    })
  })
  describe('composeClassName', () => {
    it('should be compose class name', () => {
      expect(composeClassName('test', 'test2')).toEqual('test test2')
      expect(composeClassName('test test3', 'test2')).toEqual('test test3 test2')
      expect(composeClassName('test test', 'test2', 'test2')).toEqual('test test2')
      expect(composeClassName()).toEqual('')
    })
  })
  describe('composeModifiersClassName', () => {
    it('should be compose className with modifiers', () => {
      expect(composeModifiersClassName('test', [ 'test' ])).toEqual('test_test')
      expect(composeModifiersClassName('test', 'test')).toEqual('test_test')
      expect(composeModifiersClassName('test')).toEqual('')
      expect(composeModifiersClassName('test', [ 'test', 3, '', [], {} ])).toEqual('test_test')
    })
  })
  describe('hasChildren', () => {
    it('should be has children', () => {
      expect(hasChildren(<div><div /></div>)).toBeTruthy()
      expect(hasChildren('')).toBeTruthy()
      expect(hasChildren(5)).toBeTruthy()
    })
    it.skip('should be hasnt children', () => {
      expect(hasChildren(<div />)).toBeFalsy()
      expect(hasChildren({})).toBeFalsy()
      expect(hasChildren([])).toBeFalsy()
    })
  })
  describe('mapCodelistToOptions', () => {
    const resultOptions = mockCodeListData.map(item => ({
      label: item.description,
      value: item.code,
    }))
    it('should map code list to select option model (unsorted)', () => {
      expect(mapCodelistToOptions(mockCodeListData, false)).toEqual(resultOptions)
      expect(mapCodelistToOptions(fromJS(mockCodeListData), false)).toEqual(resultOptions)
    })
    it('should map code list to select option model (sorted)', () => {
      const resultOptionsSorted = resultOptions.sort((a, b) => a.label.localeCompare(b.label))

      expect(mapCodelistToOptions(mockCodeListData)).toEqual(resultOptionsSorted)
      expect(mapCodelistToOptions(fromJS(mockCodeListData))).toEqual(resultOptionsSorted)
    })
  })
  describe('mapCodelistToRadioGroup', () => {
    const resultOptions = mockCodeListData.map(item => ({
      label: item.description,
      value: item.code,
    }))
    it('should map code list to radio group model (unsorted)', () => {
      expect(mapCodelistToRadioGroup(mockCodeListData)).toEqual(resultOptions)
      expect(mapCodelistToRadioGroup(fromJS(mockCodeListData))).toEqual(resultOptions)
    })
    it('should map code list to radio group model (sorted)', () => {
      const resultOptionsSorted = resultOptions.sort((a, b) => a.label.localeCompare(b.label))

      expect(mapCodelistToRadioGroup(mockCodeListData, true)).toEqual(resultOptionsSorted)
      expect(mapCodelistToRadioGroup(fromJS(mockCodeListData), true)).toEqual(resultOptionsSorted)
    })
  })
  describe('mapPhoneCodelistToSelect', () => {
    const resultOptions = mockCodeListData.map(item => ({
      name: `${item.code} (${item.description})`,
      value: item.description,
    }))
    it('should map code list to phone select option model (unsorted)', () => {
      expect(mapPhoneCodelistToSelect(fromJS(mockCodeListData), false)).toEqual(resultOptions)
    })
    it('should map code list to phone select option model (sorted)', () => {
      const resultOptionsSorted = resultOptions.sort((a, b) => a.name.localeCompare(b.name))
      expect(mapPhoneCodelistToSelect(fromJS(mockCodeListData))).toEqual(resultOptionsSorted)
    })
  })
  describe('shouldComponentLoadData', () => {
    it('should component load data (without prefix)', () => {
      const mockProps = {
        [API_STATE_NAMES.REQUESTIN]: false,
        [API_STATE_NAMES.LOADED]: false,
        [API_STATE_NAMES.ERROR]: false,
      }
      expect(shouldComponentLoadData(mockProps)).toBeTruthy()
      mockProps[API_STATE_NAMES.REQUESTING] = true
      mockProps[API_STATE_NAMES.LOADED] = false
      mockProps[API_STATE_NAMES.ERROR] = false
      expect(shouldComponentLoadData(mockProps)).toBeFalsy()
      mockProps[API_STATE_NAMES.REQUESTING] = false
      mockProps[API_STATE_NAMES.LOADED] = true
      mockProps[API_STATE_NAMES.ERROR] = false
      expect(shouldComponentLoadData(mockProps)).toBeFalsy()
      mockProps[API_STATE_NAMES.REQUESTING] = false
      mockProps[API_STATE_NAMES.LOADED] = false
      mockProps[API_STATE_NAMES.ERROR] = true
      expect(shouldComponentLoadData(mockProps)).toBeFalsy()
      mockProps[API_STATE_NAMES.REQUESTING] = true
      mockProps[API_STATE_NAMES.LOADED] = true
      mockProps[API_STATE_NAMES.ERROR] = true
      expect(shouldComponentLoadData(mockProps)).toBeFalsy()
    })
    it('should component load data (with prefix)', () => {
      const mockProps = {
        [prefixString(API_STATE_NAMES.REQUESTING, 'test')]: false,
        [prefixString(API_STATE_NAMES.LOADED, 'test')]: false,
        [prefixString(API_STATE_NAMES.ERROR, 'test')]: false,
      }
      expect(shouldComponentLoadData(mockProps, 'test')).toBeTruthy()
      mockProps[prefixString(API_STATE_NAMES.REQUESTING, 'test')] = true
      mockProps[prefixString(API_STATE_NAMES.LOADED, 'test')] = false
      mockProps[prefixString(API_STATE_NAMES.ERROR, 'test')] = false
      expect(shouldComponentLoadData(mockProps, 'test')).toBeFalsy()
      mockProps[prefixString(API_STATE_NAMES.REQUESTING, 'test')] = false
      mockProps[prefixString(API_STATE_NAMES.LOADED, 'test')] = true
      mockProps[prefixString(API_STATE_NAMES.ERROR, 'test')] = false
      expect(shouldComponentLoadData(mockProps, 'test')).toBeFalsy()
      mockProps[prefixString(API_STATE_NAMES.REQUESTING, 'test')] = false
      mockProps[prefixString(API_STATE_NAMES.LOADED, 'test')] = false
      mockProps[prefixString(API_STATE_NAMES.ERROR, 'test')] = true
      expect(shouldComponentLoadData(mockProps, 'test')).toBeFalsy()
      mockProps[prefixString(API_STATE_NAMES.REQUESTING, 'test')] = true
      mockProps[prefixString(API_STATE_NAMES.LOADED, 'test')] = true
      mockProps[prefixString(API_STATE_NAMES.ERROR, 'test')] = true
      expect(shouldComponentLoadData(mockProps, 'test')).toBeFalsy()
    })
  })
  describe('showOrEmpty', () => {
    it('should show value replacemnet', () => {
      expect(showOrEmpty('test')).toEqual('test')
      expect(showOrEmpty('test', 'test_componet')).toEqual('test_componet')
      expect(showOrEmpty(true, 0)).toEqual(0)
      expect(showOrEmpty('0')).toEqual('0')
      expect(showOrEmpty(false)).toEqual(false)
      expect(showOrEmpty(false, 'test_componet')).toEqual('test_componet')
      expect(showOrEmpty(0)).toEqual(0)

      expect(showOrEmpty()).toEqual(EMPTY_VALUE)
      expect(showOrEmpty('')).toEqual(EMPTY_VALUE)
      expect(showOrEmpty(void 0, 'test_componet')).toEqual(EMPTY_VALUE)
    })
  })
})
