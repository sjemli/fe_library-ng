/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'
import { List, Map } from 'immutable'

import { fieldTypes } from '@leveris/library-generated-form'

import FormTable from './FormTable.jsx'

describe('<FormTable />', () => {
  describe('render()', () => {
    it('should render form table', () => {
      const wrapper = shallow(
        <FormTable
          prefix="test"
          columns={[
            {
              type: FormTable.TABLE_COLUMN.FORM,
              field: {
                inputName: 'amount',
                type: fieldTypes.number,
              },
            },
            {
              type: FormTable.TABLE_COLUMN.FORM,
              field: {
                inputName: 'currency',
                type: fieldTypes.select,
              },
            },
          ]}
          initialValues={List([
            Map({
              id: 'thisValueId',
              amount: {
                amount: 100,
                currency: 'EUR',
              },
            }),
          ])}
          inputPropsMap={{
            amount: [ 'amount', 'amount' ],
            currency: [ 'amount', 'currency' ],
          }}
        />
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
