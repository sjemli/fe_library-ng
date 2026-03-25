import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean, select } from '@storybook/addon-knobs'
import Money from './index'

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

const sizeModifiers = {
  [Money.WIDTH_MODIFIER.S]: 'Size S',
  [Money.WIDTH_MODIFIER.M]: 'Size M',
  [Money.WIDTH_MODIFIER.L]: 'Size L',
  [Money.WIDTH_MODIFIER.XL]: 'Size XL',
  [Money.WIDTH_MODIFIER.FULL]: 'Full size',
}

const heightModifiers = {
  ['inputs_small']: '32px',
  ['']: '40px',
}

const symbols = {
  ['£']: 'GBP',
  ['$']: 'USD',
  ['€']: 'EUR',
}

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)
stories.addDecorator(intlDecorator)

stories.addWithJSX('Money', () => {
  const sizeModifier = select('Width', sizeModifiers, Money.WIDTH_MODIFIER.M)
  const heightModifier = select('Height', heightModifiers, '')
  const symbol = select('Symbol', symbols, '$')
  const label = text('Label', 'Hello label')
  const secondaryLabel = text('Secondary label', 'Secondary label')
  const placeholder = text('Placeholder', 'Placeholder')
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
      className={(hasError ? 'has-error ' : '') + (inline ? 'inputs_inline ' : '') + heightModifier}
    >
      <Money
        inputName="Money"
        symbol={symbol}
        label={label}
        secondaryLabel={secondaryLabel}
        modifiers={sizeModifier}
        disabled={disabled}
        placeholder={placeholder}
        formProps={errorMessage}
      />
    </div>
  )
})
