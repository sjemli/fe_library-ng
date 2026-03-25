/* global expect */
import React from 'react'
import { shallow, mount } from 'enzyme'
import toJson from 'enzyme-to-json'

import TimeInput from './TimeInput'

const timeWithSeconds = '22:59:22'
const timeWithoutSeconds = '22:59'

describe('<TimeInput />', () => {
  it('component should be rendered without props', () => {
    const wrapper = shallow(<TimeInput />)
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  it('component should render time without seconds', () => {
    const wrapper = mount(<TimeInput
      inputName="timeInput"
      formProps={{
        value: timeWithSeconds,
      }}
    />)
    expect(wrapper.find('input').getDOMNode().value).toBe(timeWithoutSeconds)
  })
  it('component should render time with seconds', () => {
    const wrapper = mount(<TimeInput
      inputName="timeInput"
      formProps={{
        value: timeWithSeconds,
      }}
      withSeconds
    />)
    expect(wrapper.find('input').getDOMNode().value).toBe(timeWithSeconds)
  })
})
