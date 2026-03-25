/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'
import { Map, List } from 'immutable'

import FormattedAccountNumber from './FormattedAccountNumber'
import FormattedAccountNumberList from './FormattedAccountNumberList'

describe('@leveris/library-formatted-account-number', () => {

  const ibanAccountNumberType = Map({
    accountNumber: 'BE96112100000205',
    formatCode: 'IBAN',
    bankCode: 'BANK01',
  })

  const unknownAccountNumberType = Map({
    accountNumber: 'BE96112100000205',
    formatCode: 'test',
    bankCode: 'UN01',
  })

  describe('render', () => {
    it('should be rendered with required props', () => {
      const wrapper = shallow(<FormattedAccountNumber value={ibanAccountNumberType} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with value and classname', () => {
      const wrapper = shallow(
        <FormattedAccountNumber
          value={ibanAccountNumberType}
          className={'test'}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered as IBAN', () => {
      const wrapper = shallow(<FormattedAccountNumber value={ibanAccountNumberType} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered as undefined account number type', () => {
      const wrapper = shallow(<FormattedAccountNumber value={unknownAccountNumberType} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered IBAN with bank code', () => {
      const wrapper = shallow(
        <FormattedAccountNumber
          value={ibanAccountNumberType}
          showBankCode
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered "unknown" with bank code', () => {
      const wrapper = shallow(
        <FormattedAccountNumber
          value={unknownAccountNumberType}
          showBankCode
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render first account number', () => {
      const wrapper = shallow(
        <FormattedAccountNumberList
          value={List([unknownAccountNumberType, ibanAccountNumberType])}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
