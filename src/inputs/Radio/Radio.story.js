import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean } from '@storybook/addon-knobs/react'
import Radio from './index'

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('Radio', () => {
  const label = text('Label', 'Hello Label')
  const disabled = boolean('Disabled', false)
  const hasError = boolean('Error', false)

  return (
    <div
      className={(hasError ? 'has-error ' : '')}
    >
      <Radio
        disabled={disabled}
        label={label}
      />
    </div>
  )
})
