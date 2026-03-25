/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { LIB_LEGAL_TYPE } from './constants'
import { CustomerDetail } from './CustomerDetail'

describe('CustomerDetail', () => {
  let wrapper = undefined
  beforeEach(() => {
    wrapper = shallow(
      <CustomerDetail
        id="sampleId"
        name="cutomer name"

        linkTo={() => ('link')}
        goTo={() => {}}
      />
    )
  })
  it('should be rendered with basic props', () => {
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change classname', () => {
    wrapper.setProps({ className: 'test' })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should render name without link/anchor', () => {
    wrapper.setProps({ linkTo: () => ('') })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  Object.keys(LIB_LEGAL_TYPE).forEach(key => {
    const legalType = LIB_LEGAL_TYPE[key]
    it(`should render with ${legalType} legal type`, () => {
      wrapper.setProps({
        showAvatar: true,
        gender: 'M',
        legalType,
      })
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
