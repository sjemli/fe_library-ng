import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'
import { withKnobs, text, select } from '@storybook/addon-knobs/react'
import centered from '@storybook/addon-centered'

import TooltipNote from './index'

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)
stories.addDecorator(centered)

const placementOptions = {
  [TooltipNote.TOOLTIP_PLACEMENT.TOP]: 'top',
  [TooltipNote.TOOLTIP_PLACEMENT.BOTTOM]: 'bottom',
  [TooltipNote.TOOLTIP_PLACEMENT.LEFT]: 'left',
  [TooltipNote.TOOLTIP_PLACEMENT.RIGHT]: 'right',
  [TooltipNote.TOOLTIP_PLACEMENT.TOP_RIGHT]: 'topRight',
  [TooltipNote.TOOLTIP_PLACEMENT.TOP_LEFT]: 'topLeft',
}

stories.addWithJSX('TooltipNote', () => {
  const placementOption = select('Placement', placementOptions, TooltipNote.TOOLTIP_PLACEMENT.TOP)
  const tooltipContent = text('Tooltip content', 'Tooltip content')
  const children = text('Children', '?')

  return (
    <TooltipNote
      tooltipContent={tooltipContent}
      placement={placementOption}
    >
      {children}
    </TooltipNote>
  )
})
