/* eslint-disable max-len */
import { defineMessages } from 'react-intl'

export default defineMessages({
  charactersLeft: {
    id: 'library.textarea.charactersLeft',
    description: 'Limit text',
    defaultMessage: '{charactersLeft} characters left {separator} {overLimitText}',
  },
  separator: {
    id: 'library.textarea.separator',
    description: 'Limit text separator',
    defaultMessage: '/',
  },
  overLimit: {
    id: 'library.textarea.overLimit',
    description: 'Over limit text',
    defaultMessage: 'You are {overLimit} characters over limit',
  },
})
