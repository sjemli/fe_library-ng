/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { Page } from './Page'

describe('<Page />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<Page history={{}} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered loading status', () => {
      const wrapper = shallow(<Page history={{}} loading={true} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with error', () => {
      const wrapper = shallow(<Page history={{}} error={true} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with error and with refresh button', () => {
      const mockFunction = jest.fn()
      const wrapper = shallow(
        <Page
          history={{}}
          error={true}
          onRefresh={mockFunction}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with heading and subheading', () => {
      const wrapper = shallow(
        <Page
          history={{}}
          heading="Test heading"
          subHeading="Test subheading"
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
