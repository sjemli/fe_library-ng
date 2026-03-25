import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, select } from '@storybook/addon-knobs/react'
import centered from '@storybook/addon-centered'
import Tooltip from './index'

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)
stories.addDecorator(centered)

const placementOptions = {
  [Tooltip.TOOLTIP_PLACEMENT.TOP]: 'top',
  [Tooltip.TOOLTIP_PLACEMENT.BOTTOM]: 'bottom',
  [Tooltip.TOOLTIP_PLACEMENT.LEFT]: 'left',
  [Tooltip.TOOLTIP_PLACEMENT.RIGHT]: 'right',
  [Tooltip.TOOLTIP_PLACEMENT.TOP_RIGHT]: 'topRight',
  [Tooltip.TOOLTIP_PLACEMENT.TOP_LEFT]: 'topLeft',
}

stories.addWithJSX('Tooltip', () => {
  const placementOption = select('Placement', placementOptions, Tooltip.TOOLTIP_PLACEMENT.TOP)
  const tooltipContent = text('Tooltip content', 'Tooltip content')
  const children = text('Children', '?')

  return (
    <div style={{ padding: '50px' }}>
      <Tooltip
        tooltipContent={tooltipContent}
        placement={placementOption}
      >
        {children}
      </Tooltip>
    </div>
  )
})
