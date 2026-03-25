/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'
import { List, Map } from 'immutable'

import AuthStep from './AuthStep'
import { ACTIVACTION_CODES } from './constants'

describe('<Tabs />', () => {
  describe('render()', () => {
    it('should be rendered with props', () => {
      const wrapper = shallow(
        <AuthStep
          details={List([ Map({ code: 'SMS' }), Map({ code: 'LDAPPWD' })])}
          idAuthProcess="1234"
          onSubmit={() => {}}
          onCancel={() => {}}
          submittingText="submitting"
          reCaptchaRequired
          submitButtonText="submit"
          authProps={{
            [ACTIVACTION_CODES.LDAPPWD]: {
              label: 'pwd',
              validators: ['required', 'longString'],
            },
            [ACTIVACTION_CODES.SMS]: {
              label: 'sms',
            },
          }}
          wrongValue={false}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
