import React from 'react'

import FormattedMessage from '@leveris/library-formatted-message'
import ErrorPage from '@leveris/library-error-page'

import messages from './messages'

/**
 * Page for not found situation
 * @return {ReactElement}
 */
export const NotFoundPage = () => (
  <ErrorPage
    title={<FormattedMessage {...messages.notFoundPageTitle} />}
    description={<FormattedMessage {...messages.notFoundPage} />}
  />
)

export default NotFoundPage
