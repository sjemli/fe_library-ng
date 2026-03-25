import React from 'react'

import FormattedMessage from '@leveris/library-formatted-message'
import ErrorPage from '@leveris/library-error-page'

import messages from './messages'

/**
 * Component for Access denied situation
 * @return {ReactElement}
 */
export const AccessDenied = () => (
  <ErrorPage
    title={<FormattedMessage {...messages.accessDeniedTitle} />}
    description={<FormattedMessage {...messages.accessDenied} />}
  />
)

export default AccessDenied
