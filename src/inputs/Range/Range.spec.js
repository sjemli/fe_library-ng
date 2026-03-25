/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Range from './Range'

describe('<Range />', () => {
  it('component should be rendered without props', () => {
    const wrapper = shallow(<Range />)
    expect(toJson(wrapper)).toMatchSnapshot()
  })
  xit('component should be rendered with props', () => {
    const wrapper = shallow(
      <Range
        label={<span>{'Label'}</span>}
        secondaryLabel={<span>{'Secondar label'}</span>}
        modifiers={[
          Range.WIDTH_MODIFIER.M,
        ]}
        options={
          [
            {
              valueKey: 'someKeyOne',
              fieldType: 'number',
            },
            {
              valueKey: 'someKeyTwo',
              fieldType: 'number',
            },
          ]
        }
        initialValue={{
          someKeyOne: 1,
          someKeyTwo: 2,
        }}
      />
    )
    expect(toJson(wrapper)).toMatchSnapshot()
  })
})
