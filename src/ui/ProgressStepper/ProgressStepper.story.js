import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, select } from '@storybook/addon-knobs/react'
import centered from '@storybook/addon-centered'
import ProgressStepper from './index'

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)
stories.addDecorator(centered)

const statusOptions = {
  [ProgressStepper.STATUS.COMPLETE]: 'complete',
  [ProgressStepper.STATUS.UNCOMPLETE]: 'uncomplete',
}


stories.addWithJSX('ProgressStepper', () => {
  const status = select('Placement', statusOptions, ProgressStepper.STATUS.COMPLETE)
  const label = text('Label', 'Label')

  return (
    <ProgressStepper
      steps={[{
        status,
        label,
      }]}
    />
  )
})
