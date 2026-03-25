/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Widget from './Widget'

const testText = 'some text'
const title = 'some text in title'

describe('<Widget />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<Widget />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with loading', () => {
      const wrapper = shallow(<Widget loading={true} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with children', () => {
      const wrapper = shallow(
        <Widget loading={false}>
          <span className="test-text">{testText}</span>
        </Widget>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('.test-text')).toHaveLength(1)
      expect(wrapper.find('.test-text').text()).toBe(testText)
    })
    it('should be rendered with children and loading', () => {
      const wrapper = shallow(
        <Widget loading={true}>
          {testText}
        </Widget>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('.test-text')).toHaveLength(0)
    })
    it('should be rendered with title', () => {
      const wrapper = shallow(
        <Widget
          title={title}
        >
          {testText}
        </Widget>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('.ldb-lib-widget__title')).toHaveLength(1)
      expect(wrapper.find('.ldb-lib-widget__title').text()).toBe(title)
    })
  })
})
