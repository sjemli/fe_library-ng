import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import { action } from '@storybook/addon-actions'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean, select } from '@storybook/addon-knobs/react'
import Anchor from './index'

const options = {
  [Anchor.MODIFIERS.UPPERCASE]: 'uppercase',
  [Anchor.MODIFIERS.BUTTON]: 'button',
  [Anchor.MODIFIERS.PRIMARY]: 'primary',
  [Anchor.MODIFIERS.SECONDARY]: 'secondary',
  [Anchor.MODIFIERS.LINK]: 'link',
  [Anchor.MODIFIERS.ALERT]: 'alert',
}

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('Anchor', () => {
  const option = select('Modifier', options, Anchor.MODIFIERS.UPPERCASE)
  const href = text('Href', '')
  const children = text('Children', 'Anchor')
  const disabled = boolean('Disabled', false)

  return (
    <Anchor
      href={href}
      disabled={disabled}
      onClick={action('clicked')}
      modifiers={option}
    >
      {children}
    </Anchor>
  )
})
