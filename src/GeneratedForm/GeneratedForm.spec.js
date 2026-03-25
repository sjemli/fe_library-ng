/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { GeneratedForm } from './GeneratedForm.jsx'
import { createFormBlueprint } from './utils'
import { fieldTypes } from './constants'

describe('<GeneratedForm />', () => {
  describe('render()', () => {
    it('should render generated form', () => {
      const blueprint = createFormBlueprint(
        {
          fields: [
            {
              inputName: 'someInput',
              type: fieldTypes.input,
              formOptions: {
                validators: [
                  'maxLength 10',
                ],
              },
            },
          ],
        }
      )

      const wrapper = shallow(
        <GeneratedForm
          formName="test"
          blueprint={blueprint}
        />
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
