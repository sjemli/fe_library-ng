/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { NavigationDropdownContainer } from './NavigationDropdownContainer'

describe('<NavigationDropdownContainer />', () => {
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
      menuClassName: 'test-menu-class-name',
      position:'left',
      hiddenXs:true,
    }
  })

  describe('render()', () => {
    it('Dropdown container with only required props', () => {
      const wrapper = shallow(<NavigationDropdownContainer
        {...requiredProps}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Dropdown with props - closed', () => {
      const wrapper = shallow(<NavigationDropdownContainer
        {...requiredProps}
        {...props}
        isOpen = {false}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Dropdown with props - open', () => {
      const wrapper = shallow(<NavigationDropdownContainer
        {...requiredProps}
        {...props}
        isOpen = {true}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})

