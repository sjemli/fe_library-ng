import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean, select } from '@storybook/addon-knobs'
import Multiselect from './index'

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
  [Multiselect.WIDTH_MODIFIER.S]: 'Size S',
  [Multiselect.WIDTH_MODIFIER.M]: 'Size M',
  [Multiselect.WIDTH_MODIFIER.L]: 'Size L',
  [Multiselect.WIDTH_MODIFIER.FULL]: 'Full size',
}

const heightModifiers = {
  ['inputs_small']: '32px',
  ['']: '40px',
}

const options = [
  { label: 'Option 1', value: 1 },
  { label: 'Option 2', value: 2 },
  { label: 'Option 3', value: 3 },
  { label: 'Option 4', value: 4 },
]

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)
stories.addDecorator(intlDecorator)

stories.addWithJSX('Multiselect', () => {
  const sizeModifier = select('Width', sizeModifiers, Multiselect.WIDTH_MODIFIER.M)
  const heightModifier = select('Height', heightModifiers, '')
  const label = text('Label', 'Hello label')
  const secondaryLabel = text('Secondary label', 'Secondary label')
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
      <Multiselect
        label={label}
        secondaryLabel={secondaryLabel}
        modifiers={sizeModifier}
        formProps={errorMessage}
        options={options}
      />
    </div>
  )
})
