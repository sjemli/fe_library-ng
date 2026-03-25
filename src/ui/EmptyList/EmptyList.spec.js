/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { EmptyList } from './EmptyList'

describe('EmptyList', () => {
  let wrapper = undefined
  beforeEach(() => {
    wrapper = shallow(<EmptyList />)
  })
  it('should be rendered withoud props', () => {
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change classname', () => {
    wrapper.setProps({ className: 'test' })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change titleClassName', () => {
    wrapper.setProps({ titleClassName: 'test' })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change imageClassName', () => {
    wrapper.setProps({ imageClassName: 'test' })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change message', () => {
    wrapper.setProps({ message: 'test' })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change footerAddon', () => {
    wrapper.setProps({ footerAddon: <span>{'test'}</span> })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change image', () => {
    wrapper.setProps({ image: EmptyList.IMAGES.HAPPY_EMOJI })
    expect(toJson(wrapper)).toMatchSnapshot()
    wrapper.setProps({ image: EmptyList.IMAGES.SAD_EMOJI })
    expect(toJson(wrapper)).toMatchSnapshot()
    wrapper.setProps({ image: EmptyList.IMAGES.NEUTRAL_EMOJI })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('should change size', () => {
    wrapper.setProps({ size: EmptyList.SIZES.S })
    expect(toJson(wrapper)).toMatchSnapshot()
    wrapper.setProps({ size: EmptyList.SIZES.M })
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
