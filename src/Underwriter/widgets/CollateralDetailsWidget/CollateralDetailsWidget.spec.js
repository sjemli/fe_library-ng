/* global expect */
import React from 'react'
import { Map } from 'immutable'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import CollateralDetailsWidget from './CollateralDetailsWidget'

const dataMock = Map({
  city: 'Albania',
  countryCode: 'ALB',
  description: 'Test',
  name: 'Collateral 1',
  propertyStatus: 'EXISTING',
  propertyType: 'AGR_BUILD_LAND',
  type: 'PROPERTY',
  value: 10000,
})

describe('<CollateralDetailsWidget />', () => {
  describe('render()', () => {
    it('should be rendered collateral details widget with dinamic title', () => {
      const wrapper = shallow(
        <CollateralDetailsWidget
          data={dataMock}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered collateral details widget with static title', () => {
      const wrapper = shallow(
        <CollateralDetailsWidget
          data={dataMock}
          withStaticTitle
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
