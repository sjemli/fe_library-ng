import React from 'react'
import { IntlProvider } from 'react-intl'
import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'
import { withKnobs, text, boolean, select } from '@storybook/addon-knobs'

import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import DateRangePicker from './index'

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
  [WIDTH_MODIFIER.S]: 'Size S',
  [WIDTH_MODIFIER.M]: 'Size M',
  [WIDTH_MODIFIER.L]: 'Size L',
  [WIDTH_MODIFIER.XL]: 'Size XL',
  [WIDTH_MODIFIER.FULL]: 'Full size',
}

const heightModifiers = {
  ['inputs_small']: '32px',
  ['']: '40px',
}

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs).addDecorator(intlDecorator)

stories.addWithJSX('DateRangePicker', () => {
  const sizeModifier = select('Width', sizeModifiers, WIDTH_MODIFIER.L)
  const heightModifier = select('Height', heightModifiers, '')
  const disabled = boolean('Disabled', false)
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
      className={(hasError ? 'has-error ' : '') + heightModifier}
    >
      <DateRangePicker
        modifiers={sizeModifier}
        inputName={'DateRangePicker'}
        disabled={disabled}
        formProps={errorMessage}
        label="Date range picker"
      />
    </div>
  )
})
