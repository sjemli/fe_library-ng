/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { NavigationResponsiveDropdown } from './NavigationResponsiveDropdown'

describe('<NavigationResponsiveDropdown />', () => {
  let props = {}
  let requiredProps = {}
  beforeEach(() => {
    requiredProps = {
      navigationDropdownOpen: jest.fn(),
      navigationDropdownClose: jest.fn(),
    }
    props = {
      id: 'left',
      className: 'test-class-name',
      menuTitle: 'test-menu',
      menuItems: {
        applicationMenu: [{
          id:'home',
          link:'dashboard',
          priority:50,
          url:'/operator',
        },
        {
          id:'loans',
          link:'dashboard',
          priority:100,
          url:'/operator/loans',
        }],
      },
      activeItemPrimary: 'home',
      activeItemSecondary: undefined,
      primaryMenuClassName: 'test-primary-menu-class-name',
      secondaryMenuClassName: 'test-secondar-menu-class-name',
      hiddenXs:true,
    }
  })

  describe('render()', () => {
    it('Dropdown container with only required props', () => {
      const wrapper = shallow(<NavigationResponsiveDropdown
        {...requiredProps}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Dropdown with props - closed', () => {
      const wrapper = shallow(<NavigationResponsiveDropdown
        {...requiredProps}
        {...props}
        isOpen = {false}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Dropdown with props - open', () => {
      const wrapper = shallow(<NavigationResponsiveDropdown
        {...requiredProps}
        {...props}
        isOpen = {true}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('Function testing', () => {
    let navigationDropdownOpen = undefined
    let navigationDropdownClose = undefined
    beforeEach(() => {
      navigationDropdownOpen = jest.fn()
      navigationDropdownClose = jest.fn()
    })
    describe('navigationDropdownOpen', () => {
      it('should be called navigationDropdownOpen', () => {
        const wrapper = shallow(<NavigationResponsiveDropdown
          {...props}
          navigationDropdownOpen = {navigationDropdownOpen}
          navigationDropdownClose = {navigationDropdownClose}
          isOpen = {false}
        />)
        wrapper.find('button').simulate('click', { preventDefault() {} })
        expect(navigationDropdownOpen).toBeCalledTimes(1)
      })
    })
    describe('navigationDropdownClose', () => {
      it('should be called navigationDropdownClose', () => {
        const wrapper = shallow(<NavigationResponsiveDropdown
          {...props}
          navigationDropdownOpen = {navigationDropdownOpen}
          navigationDropdownClose = {navigationDropdownClose}
          isOpen = {true}
        />)
        wrapper.find('button').simulate('click', { preventDefault() {} })
        expect(navigationDropdownClose).toBeCalledTimes(1)
      })
    })
  })
})

