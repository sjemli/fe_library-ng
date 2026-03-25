import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean, select } from '@storybook/addon-knobs'
import Iban from './index'

const SIZE_MODIFIERS = {
  [Iban.WIDTH_MODIFIER.S]: 'Size S',
  [Iban.WIDTH_MODIFIER.M]: 'Size M',
  [Iban.WIDTH_MODIFIER.L]: 'Size L',
  [Iban.WIDTH_MODIFIER.XL]: 'Size XL',
  [Iban.WIDTH_MODIFIER.FULL]: 'Full size',
}

const heightModifiers = {
  ['inputs_small']: 'inputs_small',
  ['']: 'default',
}

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('Iban', () => {
  const sizeModifier = select('Width', SIZE_MODIFIERS, Iban.WIDTH_MODIFIER.M)
  const heightModifier = select('Height', heightModifiers, '')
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
      <Iban
        inputName="Iban"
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
