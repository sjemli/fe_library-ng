/* eslint-disable react/no-multi-comp, react/prop-types */
/* global expect */
import React from 'react'
import { fromJS } from 'immutable'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import FormattedIntervalModel from './FormattedIntervalModel'

/**
 * Test format component 1
 * @param {Object} props
 * @return {ReactElement}
 */
const TestFormatComponent1 = ({ value }) => (
  <span>{value}</span>
)

/**
 * Test format component 2
 * @param {Object} props
 * @return {ReactElement}
 */
const TestFormatComponent2 = ({ amount }) => (
  <span>{amount}</span>
)

const testData = {
  from: 5.32,
  to: 8.99,
}

describe('@leveris/library-forrmatted-interval/FormattedIntervalModel', () => {
  let wrapper
  beforeEach(() => {
    const from = {
      component: TestFormatComponent1,
    }
    const to = {
      component: TestFormatComponent2,
      valuePropName: 'amount',
    }
    wrapper = shallow(
      <FormattedIntervalModel
        from={from}
        to={to}
        data={testData}
      />
    )
  })
  describe('render', () => {
    it('should be render with required props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be changed className', () => {
      wrapper.setProps({
        className: 'test-classes',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be change tagName', () => {
      wrapper.setProps({
        tagName: 'div',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be use immutable data', () => {
      wrapper.setProps({
        data: fromJS(testData),
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be set other props for from or to', () => {
      wrapper.setProps({
        from: {
          component: TestFormatComponent1,
          className: 'TestFormatComponent1',
          testProp: 'test',
        },
        to: {
          component: TestFormatComponent1,
          className: 'TestFormatComponent2',
          testProp: 'test2',
        },
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
