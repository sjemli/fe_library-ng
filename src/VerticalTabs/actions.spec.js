/* global expect */
import * as constants from './constants'
import {
  resetTabs,
  resetGroup,
  addTabsGroup,
  updateTabsGroup,
  removeTabsGroup,
  setActiveTab,
} from './actions'

describe('@leveris/library-vertical-tabs/actions', () => {
  describe('resetTabs', () => {
    it('should create action for reset tabs', () => {
      expect(resetTabs()).toEqual({
        type: constants.VERTICAL_TABS_RESET,
      })
      expect(resetTabs('something')).toEqual({
        type: constants.VERTICAL_TABS_RESET,
      })
    })
  })
  describe('resetGroup', () => {
    it('should create action for reset group', () => {
      expect(resetGroup()).toEqual({
        type: constants.VERTICAL_TABS_RESET_TABS_GROUP,
        groupName: undefined,
      })
      expect(resetGroup('group_name')).toEqual({
        type: constants.VERTICAL_TABS_RESET_TABS_GROUP,
        groupName: 'group_name',
      })
    })
  })
  describe('addTabsGroup', () => {
    it('should create action for add tabs group', () => {
      expect(addTabsGroup()).toEqual({
        type: constants.VERTICAL_TABS_ADD_TABS_GROUP,
        groupName: undefined,
        tabs: undefined,
        active: undefined,
      })
      expect(addTabsGroup('group_name', [ 'tabs1', 'tabs2' ], 'isActive')).toEqual({
        type: constants.VERTICAL_TABS_ADD_TABS_GROUP,
        groupName: 'group_name',
        tabs: [ 'tabs1', 'tabs2' ],
        active: 'isActive',
      })
      expect(addTabsGroup('group_name', 'isActive', [ 'tabs1', 'tabs2' ])).toEqual({
        type: constants.VERTICAL_TABS_ADD_TABS_GROUP,
        groupName: 'group_name',
        tabs: 'isActive',
        active: [ 'tabs1', 'tabs2' ],
      })
    })
  })
  describe('updateTabsGroup', () => {
    it('should create action for update group', () => {
      expect(updateTabsGroup()).toEqual({
        type: constants.VERTICAL_TABS_UPDATE_TABS_GROUP,
        groupName: undefined,
        tabs: undefined,
      })
      expect(updateTabsGroup('group_name', [ 'tabs1', 'tabs2' ])).toEqual({
        type: constants.VERTICAL_TABS_UPDATE_TABS_GROUP,
        groupName: 'group_name',
        tabs: [ 'tabs1', 'tabs2' ],
      })
      expect(updateTabsGroup('group_name', 'isActive')).toEqual({
        type: constants.VERTICAL_TABS_UPDATE_TABS_GROUP,
        groupName: 'group_name',
        tabs: 'isActive',
      })
    })
  })
  describe('removeTabsGroup', () => {
    it('should create action for remove group', () => {
      expect(removeTabsGroup()).toEqual({
        type: constants.VERTICAL_TABS_REMOVE_TABS_GROUP,
        groupName: undefined,
      })
      expect(removeTabsGroup('group_name')).toEqual({
        type: constants.VERTICAL_TABS_REMOVE_TABS_GROUP,
        groupName: 'group_name',
      })
      expect(removeTabsGroup([])).toEqual({
        type: constants.VERTICAL_TABS_REMOVE_TABS_GROUP,
        groupName: [],
      })
    })
  })
  describe('setActiveTab', () => {
    it('should create action for set active tab', () => {
      expect(setActiveTab()).toEqual({
        type: constants.VERTICAL_TABS_SET_ACTIVE_TAB,
        groupName: undefined,
        active: undefined,
      })
      expect(setActiveTab('group_name', 'isActive')).toEqual({
        type: constants.VERTICAL_TABS_SET_ACTIVE_TAB,
        groupName: 'group_name',
        active: 'isActive',
      })
    })
  })
})
