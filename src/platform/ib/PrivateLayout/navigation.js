import React from 'react'
import FormattedMessage from '@leveris/library-formatted-message'
import {
  NAVIGATION_MENU_ITEMS,
} from '../navigation/constants'

import messages from './messages'

export const LEFT_DROPDOWN_ITEMS = [
  NAVIGATION_MENU_ITEMS.MESSAGES_COUNT,
]

export const RIGHT_DROPDOWN_ITEMS = [
  {
    id: 'applications',
    link: 'applications',
    title: <FormattedMessage {...messages.newProduct} />,
  },
  NAVIGATION_MENU_ITEMS.CONSENTS,
  NAVIGATION_MENU_ITEMS.CHANGE_PASSWORD,
  NAVIGATION_MENU_ITEMS.SETTINGS,
  NAVIGATION_MENU_ITEMS.LOGOUT,
]

export const NAVIGATION_MENU = [
  NAVIGATION_MENU_ITEMS.MESSAGES_COUNT,
]
