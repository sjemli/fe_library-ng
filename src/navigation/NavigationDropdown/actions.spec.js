/* global expect */
import * as constants from './constants'
import {
  navigationDropdownOpen,
  navigationDropdownClose,
  navigationDropdownSetActive,
  navigationDropdownSetTitle,
} from './actions'

describe('@leveris/library-navigation-dropdown/actions', () => {
  describe('navigationDropdownOpen', () => {
    it('should set dropdown open', () => {
      expect(navigationDropdownOpen()).toEqual({
        type: constants.NAVIGATION_DROPDOWN_OPEN,
        dropdownId: undefined,
      })
      expect(navigationDropdownOpen('id')).toEqual({
        type: constants.NAVIGATION_DROPDOWN_OPEN,
        dropdownId: 'id',
      })
    })
  })
  describe('navigationDropdownClose', () => {
    it('should set dropdown close', () => {
      expect(navigationDropdownClose()).toEqual({
        type: constants.NAVIGATION_DROPDOWN_CLOSE,
        dropdownId: undefined,
      })
      expect(navigationDropdownClose('id')).toEqual({
        type: constants.NAVIGATION_DROPDOWN_CLOSE,
        dropdownId: 'id',
      })
    })
  })
  describe('navigationDropdownSetActive', () => {
    it('should set dropdown close', () => {
      expect(navigationDropdownSetActive()).toEqual({
        type: constants.NAVIGATION_DROPDOWN_SET_ACTIVE,
        dropdownId: undefined,
        itemId: undefined,
      })
      expect(navigationDropdownSetActive('dropdownId', 'itemId')).toEqual({
        type: constants.NAVIGATION_DROPDOWN_SET_ACTIVE,
        dropdownId: 'dropdownId',
        itemId: 'itemId',
      })
    })
  })
  describe('navigationDropdownSetTitle', () => {
    it('should set dropdown close', () => {
      expect(navigationDropdownSetTitle()).toEqual({
        type: constants.NAVIGATION_DROPDOWN_SET_TITLE,
        dropdownId: undefined,
        title: undefined,
      })
      expect(navigationDropdownSetTitle('dropdownId', 'title')).toEqual({
        type: constants.NAVIGATION_DROPDOWN_SET_TITLE,
        dropdownId: 'dropdownId',
        title: 'title',
      })
    })
  })
})
