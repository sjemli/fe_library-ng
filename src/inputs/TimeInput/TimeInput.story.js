import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean, select } from '@storybook/addon-knobs'
import TimeInput from './index'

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
  [TimeInput.WIDTH_MODIFIER.S]: 'Size S',
  [TimeInput.WIDTH_MODIFIER.M]: 'Size M',
  [TimeInput.WIDTH_MODIFIER.L]: 'Size L',
  [TimeInput.WIDTH_MODIFIER.XL]: 'Size XL',
  [TimeInput.WIDTH_MODIFIER.FULL]: 'Full size',
}

const heightModifiers = {
  ['inputs_small']: '32px',
  ['']: '40px',
}

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)
stories.addDecorator(intlDecorator)

stories.addWithJSX('TimeInput', () => {
  const sizeModifier = select('Width', sizeModifiers, TimeInput.WIDTH_MODIFIER.M)
  const heightModifier = select('Height', heightModifiers, '')
  const label = text('Label', 'Hello label')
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
      <TimeInput
        label={label}
        modifiers={sizeModifier}
        formProps={errorMessage}
      />
    </div>
  )
})
