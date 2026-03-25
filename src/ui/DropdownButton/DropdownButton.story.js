import React from 'react'

import { storiesOf, setAddon } from '@storybook/react'
import { action } from '@storybook/addon-actions'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text, boolean, select } from '@storybook/addon-knobs/react'
import DropdownButton from './index'

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs)

const buttonOptions = {
  [DropdownButton.BUTTON_OPTIONS.PRIMARY]: 'PRIMARY',
  [DropdownButton.BUTTON_OPTIONS.SECONDARY]: 'SECONDARY',
  [DropdownButton.BUTTON_OPTIONS.LINK]: 'LINK',
  [DropdownButton.BUTTON_OPTIONS.ALERT]: 'ALERT',
  [DropdownButton.BUTTON_OPTIONS.ALERT_LINK]: 'ALERT LINK',
}

const alignOptions = {
  [DropdownButton.ALIGN.LEFT]: 'LEFT',
  [DropdownButton.ALIGN.RIGHT]: 'RIGHT',
}

stories.addWithJSX('DropdownButton', () => {
  const menuTitle = text('Menu title', 'Menu title')
  const menuItems = text('Menu items', 'Item 1,Item 2,Item 3')
  const menuItemsArray = []
  menuItems.split(',').map(item => menuItemsArray.push({
    'id': item,
    'title': item,
  }))

  const buttonOption = select('Button option', buttonOptions)
  const disabled = boolean('Disabled', false)
  const alignOption = select('Align', alignOptions)

  return (
    <DropdownButton
      menuTitle={menuTitle}
      menuItems={menuItemsArray}
      buttonOption={buttonOption}
      disabled={disabled}
      align={alignOption}
      onMenuItemClick={action('menu item clicked')}
    />
  )
})
