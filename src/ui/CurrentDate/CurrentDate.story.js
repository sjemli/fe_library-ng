import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text } from '@storybook/addon-knobs/react'
import CurrentDate from './index'

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('CurrentDate', () => {
  const dateFormat = text('Date format', null)

  return (
    <CurrentDate
      dateFormat={dateFormat}
    />
  )
})
