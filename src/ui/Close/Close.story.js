import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import { action } from '@storybook/addon-actions'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean, select } from '@storybook/addon-knobs/react'
import Close from './index'

const options = {
  'null': 'null',
  'row-close': 'row-close',
}

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('Close', () => {
  const showCloseSymbol = boolean('Show close symbol', true)
  const children = text('Close text', 'Close')
  const option = select('Modifiers', options)

  return (
    <Close
      showCloseSymbol={showCloseSymbol}
      onClick={action('clicked')}
      modifiers={option}
    >
      {children}
    </Close>
  )
})
