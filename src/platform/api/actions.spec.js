/* global expect */
import React from 'react'
import { shallowWithIntl } from '@leveris/jest-config/utils/intl'

import {
  SERVER_AUTH_REQUIRED,
} from '@leveris/library-common/constants/actions'
import FormattedMessage from '@leveris/library-formatted-message'
import {
  AS_API_FORBIDDEN,
} from './constants'
import messages from './messages'

import {
  apiGlobalErrorMsg,
  apiFatalErrorMsg,
  authRequiredAction,
  apiForbidden,
} from './actions'

/**
 * Create tests for action with same interface
 * @param {function} actionCreator
 * @param {string} type
 */
const apiActionTests = (actionCreator, type) => {
  it('should create action with no params', () => {
    expect(actionCreator()).toEqual({
      type,
    })
  })
  it('should create action with params', () => {
    expect(
      actionCreator(
        'payload',
        { actionPayload: true },
        'headers',
        'request',
      )
    ).toEqual({
      type,
      payload: 'payload',
      actionPayload: true,
      headers: 'headers',
      request: 'request',
    })
  })

}

describe('middleware/api/middleware/apiActions', () => {
  describe('apiGlobalErrorMsg', () => {
    it('should create notification action with text with idCall', () => {
      const wrapper = shallowWithIntl(
        <FormattedMessage
          {...messages.serverGenericErrorWithId}
          values={{ idCall: '1234' }}
        />
      )

      const result = apiGlobalErrorMsg('1234')
      expect(wrapper.text()).toEqual(shallowWithIntl(result.notification.text).text())
    })

    it('should create notification action with text without idCall', () => {
      const wrapper = shallowWithIntl(
        <FormattedMessage
          {...messages.serverGenericError}
        />
      )

      const result = apiGlobalErrorMsg()
      expect(wrapper.text()).toEqual(shallowWithIntl(result.notification.text).text())
    })
  })

  describe('apiFatalErrorMsg', () => {
    it('should create notification action', () => {
      const wrapper = shallowWithIntl(
        <FormattedMessage
          {...messages.serverGenericError}
        />
      )

      const result = apiFatalErrorMsg()
      expect(wrapper.text()).toEqual(shallowWithIntl(result.notification.text).text())
      expect(result.notification.type).toEqual('danger')
    })
  })

  describe('authRequiredAction', () => {
    apiActionTests(authRequiredAction, SERVER_AUTH_REQUIRED)
  })

  describe('apiForbidden', () => {
    apiActionTests(apiForbidden, AS_API_FORBIDDEN)
  })
})

