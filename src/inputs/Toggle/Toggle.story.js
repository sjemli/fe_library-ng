import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean } from '@storybook/addon-knobs'
import Toggle from './index'

const DEFAULT_LOCALE = 'en'

/**
 * Intl Decorator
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
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)
stories.addDecorator(intlDecorator)

stories.addWithJSX('Toggle', () => {
  const label = text('Label', 'Hello label')
  const secondaryLabel = text('Secondary label', 'Secondary label')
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
      <Toggle
        label={label}
        secondaryLabel={secondaryLabel}
        disabled={disabled}
        formProps={errorMessage}
        value={true}
      />
    </div>
  )
})
