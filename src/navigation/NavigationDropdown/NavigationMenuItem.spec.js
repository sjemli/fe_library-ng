/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import NavigationMenuItem from './NavigationMenuItem'

describe('<NavigationMenuItem />', () => {
  describe('render()', () => {
    it('MenuItem with no props', () => {
      const wrapper = shallow(<NavigationMenuItem />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Active MenuItem with props', () => {
      const wrapper = shallow(<NavigationMenuItem
        active = {true}
        separator = {false}
        disabled = {false}
        onClick = {jest.fn()}
        hasResponsiveDropdownStyles = {false}
        hasSubItems = {false}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Responsive MenuItem with props', () => {
      const wrapper = shallow(<NavigationMenuItem
        active = {false}
        separator = {false}
        disabled = {false}
        onClick = {jest.fn()}
        hasResponsiveDropdownStyles = {true}
        hasSubItems = {false}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('Separator MenuItem', () => {
      const wrapper = shallow(<NavigationMenuItem
        active = {false}
        separator = {true}
        disabled = {false}
        onClick = {jest.fn()}
        hasResponsiveDropdownStyles = {false}
        hasSubItems = {false}
      />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('Function testing', () => {
    const onClick = jest.fn()
    it('should be called onClick', () => {
      const wrapper = shallow(<NavigationMenuItem
        active = {false}
        separator = {false}
        disabled = {false}
        onClick = {onClick}
        hasResponsiveDropdownStyles = {false}
        hasSubItems = {false}
      />)
      wrapper.find('li').simulate('click')
      expect(onClick).toBeCalledTimes(1)
    })
  })
})

