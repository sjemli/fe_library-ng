/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import NavigationDropdown from './NavigationDropdown'

describe('<NavigationDropdown />', () => {
  let props = {}
  let requiredProps = {}
  beforeEach(() => {
    requiredProps = {
      openDropdownMenu: jest.fn(),
      closeDropdownMenu: jest.fn(),
    }
    props = {
      menuTitle: 'test-menu',
      menuItems: [
        {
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
        },
      ],
      activeItem: 'home',
      menuClassName: 'test-class-name',
      position:'left',
      hiddenXs:true,
    }
  })

  describe('render()', () => {
    it('Dropdown with only required props - closed', () => {
      const wrapper = shallow(<NavigationDropdown
        {...requiredProps}
        isOpen = {false}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Dropdown with only required props - open', () => {
      const wrapper = shallow(<NavigationDropdown
        {...requiredProps}
        isOpen = {true}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Dropdown with props - closed', () => {
      const wrapper = shallow(<NavigationDropdown
        {...requiredProps}
        {...props}
        isOpen = {false}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Dropdown with props - open', () => {
      const wrapper = shallow(<NavigationDropdown
        {...requiredProps}
        {...props}
        isOpen = {true}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('Function testing', () => {
    let openDropdownMenu = undefined
    let closeDropdownMenu = undefined
    beforeEach(() => {
      openDropdownMenu = jest.fn()
      closeDropdownMenu = jest.fn()
    })
    describe('openDropdownMenu', () => {
      it('should be called openDropdownMenu', () => {
        const wrapper = shallow(<NavigationDropdown
          {...props}
          openDropdownMenu = {openDropdownMenu}
          closeDropdownMenu = {closeDropdownMenu}
          isOpen = {false}
        />)
        wrapper.find('a').simulate('click', { preventDefault() {} })
        expect(openDropdownMenu).toBeCalledTimes(1)
      })
    })
    describe('closeDropdownMenu', () => {
      it('should be called closeDropdownMenu', () => {
        const wrapper = shallow(<NavigationDropdown
          {...props}
          openDropdownMenu = {openDropdownMenu}
          closeDropdownMenu = {closeDropdownMenu}
          isOpen = {true}
        />)
        wrapper.find('a').simulate('click', { preventDefault() {} })
        expect(closeDropdownMenu).toBeCalledTimes(1)
      })
    })
  })
})

