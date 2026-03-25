import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text } from '@storybook/addon-knobs/react'
import Leaders from './index'

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('Leaders', () => {

  const label1 = text('Label 1', 'Label 1')
  const value1 = text('Value 1', 'Value 1')
  const label2 = text('Label 2', 'Label 2')
  const value2 = text('Value 2', 'Value 2')
  const values = [
    {
      key: '1',
      label: label1,
      value: value1,
    },
    {
      key: '2',
      label: label2,
      value: value2,
    },
  ]

  return (
    <Leaders
      values={values}
    />
  )
})
