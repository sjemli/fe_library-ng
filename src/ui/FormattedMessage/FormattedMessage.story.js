import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'

import { withKnobs, text } from '@storybook/addon-knobs/react'
import FormattedMessage from './index'

const DEFAULT_LOCALE = 'en'

/**
 * Intl decorator
 * @param {function} story
 * @return {ReactElement}
 */
const intlDecorator = story => (
  <IntlProvider
    locale={DEFAULT_LOCALE}
  >
    { story() }
  </IntlProvider>
)

setAddon(JSXAddon)
const stories = storiesOf('UI', module)
stories.addDecorator(withKnobs).addDecorator(intlDecorator)

stories.addWithJSX('FormattedMessage', () => {
  const tagName = text('tagName', 'h1')
  const id = text('id', 'test')
  const description = text('description', 'test')
  const defaultMessage = text('defaultMessage',
    'Odpoveď na základnú otázku života, vesmíru a vôbec je {value}')
  const value = text('value', '42')
  return (
    <FormattedMessage
      tagName={tagName}
      id={id}
      description={description}
      defaultMessage={defaultMessage}
      values={{
        value,
      }}
    />
  )
})
