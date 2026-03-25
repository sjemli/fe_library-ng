/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { SearchNotFound } from './SearchNotFound'

describe('SearchNotFound', () => {

  it('should be rendered withoud props', () => {
    const wrapper = shallow(<SearchNotFound />)
    expect(toJson(wrapper)).toMatchSnapshot()
  })

  it('should change message', () => {
    const wrapper = shallow(<SearchNotFound text="Not found text" />)
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
