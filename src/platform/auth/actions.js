import React from 'react'

import FormattedMessage from '@leveris/library-formatted-message'
import { addNotification } from '@leveris/library-notifications'

import { AS_AGENDA_SYSTEM } from '@leveris/platform-agendas/constants'
import { setAgendaKey } from '@leveris/platform-agendas/actions'

import {
  AS_AUTH_LOGGED_OFF_NOTIFICATION_ID,
  AS_AUTH_CONTEXT_RESET_REDIRECT,
  AS_RESET_CONTEXT,
} from './constants'

import messages from './messages'

/**
 * Action creator for set context reset redirect
 *
 * @param {string} link Link for redirect after logout
 * @return {Object}
 */
export const setContextResetRedirect = link => setAgendaKey(
  AS_AGENDA_SYSTEM,
  AS_AUTH_CONTEXT_RESET_REDIRECT,
  link
)

/**
 * Unsets current JWT token from SYSTEM agenda (user lost his identity returing
 * to anynymous mode and emits redirect to root (just in case)
 *
 * @param {boolean} [logout=false]
 * @returns {function()} redux action
 */
export const resetContext = (logout = false) => ({
  type: AS_RESET_CONTEXT,
  logout,
})

/**
 * Logged out notification action creator
 *
 * @returns {Object} redux action
 */
export const authLoggedOutMsg = () => addNotification({
  text: <FormattedMessage {...messages.forceLogout} />,
  type: 'danger',
}, AS_AUTH_LOGGED_OFF_NOTIFICATION_ID)
