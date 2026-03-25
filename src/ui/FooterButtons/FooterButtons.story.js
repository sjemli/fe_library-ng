import React from 'react'
import { IntlProvider } from 'react-intl'

import { storiesOf, setAddon } from '@storybook/react'
import JSXAddon from 'storybook-addon-jsx'
import { action } from '@storybook/addon-actions'

import { withKnobs, text, boolean } from '@storybook/addon-knobs/react'
import FooterButtons from './index'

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

stories.addWithJSX('FooterButtons', () => {
  const orText = text('orText', 'or')
  const showOrText = boolean('Show orText', false)
  const confirmText = text('Custom confirm text', '')
  const cancelText = text('Custom cancel text', '')
  const submittingText = text('Custom submitting text', 'Custom submitting text')
  const formStatusPropsSubmitting = boolean('Form status - submitting', false)
  const formStatusPropsDirty = boolean('Form status - dirty', true)

  return (
    <FooterButtons
      orText={showOrText ? orText : undefined}
      confirmText={confirmText}
      confirmClick={action('confirm clicked')}
      cancelText={cancelText}
      cancelClick={action('cancel clicked')}
      submittingText={submittingText}
      formStatusProps = {{
        submitting: formStatusPropsSubmitting,
        dirty: formStatusPropsDirty,
      }}
    />
  )
})
