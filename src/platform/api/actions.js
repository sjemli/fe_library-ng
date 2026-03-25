import React from 'react'

import FormattedMessage from '@leveris/library-formatted-message'
import { isDefined } from '@leveris/library-utils/common'
import { addNotification } from '@leveris/library-notifications'
import {
  SERVER_AUTH_REQUIRED,
} from '@leveris/library-common/constants/actions'

import {
  AS_API_FORBIDDEN,
  AS_API_CALL,
  AS_SET_HEADER,
  AS_REMOVE_HEADER,
} from './constants'
import messages from './messages'

/**
 * Calls api outside module
 *
 * @param {Object} call - call description, needs to contain pula entry
 * @param {Object} payload - additional payload
 *
 * @returns {Object}
 */
export const callApi = (call = {}, payload) => ({
  type: AS_API_CALL,
  payload,
  ...call,
})

/**
 * Global error notification action creator
 *
 * @param {*} idCall - call id
 * @returns {Object} redux action
 */
export const apiGlobalErrorMsg = idCall => addNotification({
  text: isDefined(idCall)
    ? (
      <FormattedMessage
        {...messages.serverGenericErrorWithId}
        values={{ idCall }}
      />
    )
    : (
      <FormattedMessage {...messages.serverGenericError} />
    ),
  type: 'danger',
})

/**
 * Fatal error notification action creator
 *
 * @returns {Object} redux action
 */
export const apiFatalErrorMsg = () => addNotification({
  text: (
    <FormattedMessage {...messages.serverGenericError} />
  ),
  type: 'danger',
})

/**
 * Auth required action creator
 *
 * @param {*} payload - response payload
 * @param {*} actionPayload - additional payload provided to the action
 * @param {Object} headers - headers from request
 * @param {Object} request - original request
 *
 * @returns {Object} redux action
 */
export const authRequiredAction = (payload, actionPayload, headers, request) => ({ // eslint-disable-line max-len
  type: SERVER_AUTH_REQUIRED,
  headers,
  request,
  payload,
  ...actionPayload,
})

/**
 * Forbidden action creator
 *
 *  original request
 * @param {*} payload - error payload
 * @param {*} actionPayload - additional payload provided to the action
 * @param {Object} headers - headers from request
 * @param {Object} request - original request
 *
 * @returns {Object} redux action
 */
export const apiForbidden = (payload, actionPayload, headers, request) => ({
  type: AS_API_FORBIDDEN,
  headers,
  request,
  payload,
  ...actionPayload,
})

/**
 * Register endpoints action creator
 * @param {string} header - header name
 * @param {string} value - header value
 * @returns {Object}
 */
export const setHeader = (header, value) => ({
  type: AS_SET_HEADER,
  header,
  value,
})

/**
 * Remove header
 * @param {string} header - header name
 * @returns {Object}
 */
export const removeHeader = header => ({
  type: AS_REMOVE_HEADER,
  header,
})
