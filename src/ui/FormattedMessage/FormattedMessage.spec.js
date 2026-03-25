/* global expect */
import React from 'react'

import { mountWithIntl } from '@leveris/jest-config/utils/intl'

import FormattedMessage from './FormattedMessage'


describe('<FormattedMessage />', () => {
  describe('render()', () => {
    it('should render message', () => {
      const message = {
        id: 'some.message',
        description: 'Some description',
        defaultMessage: 'Some Message',
      }
      const wrapper = mountWithIntl(<FormattedMessage {...message} />)
      expect(wrapper.text()).toEqual('Some Message')
    })

    it('should render nothing when no message passed', () => {
      const wrapper = mountWithIntl(<FormattedMessage />)
      expect(wrapper.text()).toEqual(null)
    })

    it('should render message with params', () => {
      const message = {
        id: 'message.with.params',
        description: 'With params',
        defaultMessage: 'Number is {number}',
      }

      const wrapper = mountWithIntl(
        <FormattedMessage
          {...message}
          values={{ number: '1234' }}
        />
      )
      expect(wrapper.text()).toEqual('Number is 1234')
    })
  })
})
