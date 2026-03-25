import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text } from '@storybook/addon-knobs/react'
import FormMessage from './index'

const DEFAULT_LOCALE = 'en'

/**
 * Intl decorator
 * @param {function} story
 * @return {ReactElement}
 */
const intlDecorator = story => (
  <IntlProvider
    locale={DEFAULT_LOCALE}
  >
    { story() }
  </IntlProvider>
)

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs).addDecorator(intlDecorator)

stories.addWithJSX('FormMessage', () => {

  const errorMessage = {
    error: {
      args: {},
      message: {
        defaultMessage: text('Error message', 'Error message.'),
        id: ' ',
      },
    },
  }

  return (
    <FormMessage
      formStatusProps={errorMessage}
    />
  )
})
