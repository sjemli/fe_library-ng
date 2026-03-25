import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { action } from '@storybook/addon-actions'
import { withKnobs, text, boolean, number } from '@storybook/addon-knobs/react'

import Button from '@leveris/library-button'
import { createBem } from '@leveris/library-utils/bem'

import CountdownWrapper from './index'

const getClasses = createBem('lib-countdown-wrapper')

setAddon(JSXAddon)
const stories = storiesOf('Form inputs', module)
stories.addDecorator(withKnobs)

stories.addWithJSX('CountdownWrapper', () => {
  const label = text('Label', 'CountdownWrapper example')
  const disabled = boolean('Disabled', false)
  const hasError = boolean('Error', false)
  const interval = number('Interval', 30)
  const periodic = boolean('Periodic', false)

  return (
    <div
      className={(hasError ? 'has-error ' : '')}
    >
      <CountdownWrapper
        interval={interval}
        periodic={periodic}
        countdownMessage={seconds => (
          `Apocalypse is going to begin in ${seconds} seconds.`
        )}
      >
        <Button
          modifiers={Button.BUTTON_OPTIONS.LINK}
          option={Button.BUTTON_OPTIONS.LINK}
          type="button"
          onClick={action('onClick')}
          disabled={disabled}
          className={getClasses('resend-button')}
        >
          {label}
        </Button>
      </CountdownWrapper>
    </div>
  )
})
