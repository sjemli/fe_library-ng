/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import LoadStatus from './LoadStatus'

describe('<LoadStatus />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<LoadStatus />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered loading status', () => {
      const wrapper = shallow(<LoadStatus loading={true} />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('Pending')).toHaveLength(1)
    })
    it('should be rendered with error', () => {
      const wrapper = shallow(<LoadStatus error={true} />)
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('FormattedMessage')).toHaveLength(1)
    })
    it('should be rendered with error and with refresh button', () => {
      const mockFunction = jest.fn()
      const wrapper = shallow(<LoadStatus error={true} onRefresh={mockFunction} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it.skip('should on refresh function click', () => {
      const mockFunction = jest.fn()
      const wrapper = shallow(<LoadStatus error={true} onRefresh={mockFunction} />)
      wrapper.find('a').simulate('click')
      expect(mockFunction).toHaveBeenCalledTimes(1)
    })

  })
})
