import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import { action } from '@storybook/addon-actions'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean } from '@storybook/addon-knobs/react'
import Checkbox from './index'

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
stories.addDecorator(withKnobs).addDecorator(intlDecorator)

stories.addWithJSX('Checkbox', () => {
  const label = text('Label', 'Hello label')
  const disabled = boolean('Disabled', false)
  const inline = boolean('Inline', false)
  const hasError = boolean('Error', false)
  const errorMessage = {
    error: {
      args: {},
      message: {
        defaultMessage: text('Error message', 'Error message.'),
        id: ' ',
      },
    },
    valid: !hasError,
  }

  return (
    <div
      className={(hasError ? 'has-error ' : '') + (inline ? 'inputs_inline ' : '')}
    >
      <Checkbox
        onChange={action('checked')}
        disabled={disabled}
        label={label}
        formProps={errorMessage}
      />
    </div>
  )
})
