import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean } from '@storybook/addon-knobs/react'
import PhoneSelect from './index'

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('PhoneSelect', () => {
  const label = text('Label', 'Hello Label')
  const secLabel = text('Label', 'Secondary label')
  const disabled = boolean('Disabled', false)
  const hasError = boolean('Error', false)

  return (
    <div
      className={(hasError ? 'has-error ' : '')}
    >
      <PhoneSelect
        disabled={disabled}
        label={label}
        secondaryLabel={secLabel}
        prefixOptions={[
          {
            label: '+420',
            value: 'cz',
          },
          {
            label: '+44',
            value: 'uk',
          },
        ]}
      />
    </div>
  )
})
