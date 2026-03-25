/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Input from '@leveris/library-input'
import ConnectedField from './ConnectedField'

describe('<ConnectedField />', () => {
  describe('render()', () => {
    it('should component be rendered', () => {
      const wrapper = shallow(
        <ConnectedField
          inputName="test"
          inputComponent={Input}
        />
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
