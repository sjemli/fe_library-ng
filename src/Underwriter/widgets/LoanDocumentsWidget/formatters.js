/* eslint-disable react/display-name */
import React from 'react'

import FormattedMessage from '@leveris/library-formatted-message'

import messages from './messages'

/**
 * File missing formatter
 *
 * @param {function} bem
 *
 * @returns {ReactElement|string}
 */
export const fileMissingFormatter = bem => value =>
  parseInt(value) === 0
    ? <FormattedMessage
      className={bem('column-content', 'highlight')}
      {...messages.fileMissing}
    />
    : value
