import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean } from '@storybook/addon-knobs/react'
import ValidationMessage from './index'

const DEFAULT_LOCALE = 'en'

/**
 * Intl decorator
 * @param {*} story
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
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)
stories.addDecorator(intlDecorator)
stories.addWithJSX('ValidationMessage', () => {
  const show = boolean('Show', true)
  const errorObject = {
    message: {
      id: 'form.validation.required',
      defaultMessage: text('Error message', 'Cannot be empty.'),
    },
    args: {},
  }

  return (
    <ValidationMessage
      error={errorObject}
      show={show}
    />
  )
})
