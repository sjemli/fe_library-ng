/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'
import {
  IntlProvider,
} from 'react-intl'

import { Percentage } from './Percentage'
describe('@leveris/library-formatted-percentage', () => {

  const intlProvider = new IntlProvider({ locale: 'en' }, {})
  const { intl } = intlProvider.getChildContext()

  describe('render', () => {
    let wrapper
    beforeEach(() => {
      wrapper = shallow(
        <Percentage
          intl={intl}
          amount={0}
        />
      )
    })
    it('should be rendered with required props only', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should show number amount', () => {
      wrapper.setProps({
        amount: 55.5,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should show string amount', () => {
      wrapper.setProps({
        amount: '55.5',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render empty value element', () => {
      wrapper.setProps({
        emptyValue: <span>{'Empty value element'}</span>,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should reneder with different decimals', () => {
      wrapper.setProps({
        amount: 55.555555,
        decimals: 1,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        amount: 55.555555,
        decimals: '2',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        amount: 55.555555,
        decimals: 3,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        amount: 55.555555,
        decimals: '4',
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should reneder fixed decimals', () => {
      wrapper.setProps({
        amount: 55.5000,
        decimals: 4,
        fixedDecimals: true,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
      wrapper.setProps({
        amount: 55.5000,
        decimals: 4,
        fixedDecimals: false,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
