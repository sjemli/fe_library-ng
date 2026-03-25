import React, { memo } from 'react'

import FormattedMessage from '@leveris/library-formatted-message'
import { GeneratedLeaders } from '@leveris/library-leaders'
import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'

import { UW_CONTACT_INFORMATION_LEADERS_CONFIG } from './constants'
import messages from './messages'
import { contactInformationPropType } from './propTypes'

const bem = createBem('uw-applicant-contact-information-widget')

/**
 * Applicant widget
 *
 * @param {Object} props
 * @param {Immutable.Map} props.data
 *
 * @returns {ReactElement}
 */
export const ContactInformationWidget = ({ data }) => {
  return (
    <Widget
      className={bem()}
      title={<FormattedMessage {...messages.widgetTitle} />}
      modifiers={[
        Widget.WIDTH_MODIFIER[3],
      ]}
    >
      <GeneratedLeaders
        className={bem('leaders')}
        leadersGroups={[UW_CONTACT_INFORMATION_LEADERS_CONFIG]}
        item={data}
        messages={messages}
      />
    </Widget>
  )
}

ContactInformationWidget.propTypes = {
  data: contactInformationPropType.isRequired,
}

export default memo(ContactInformationWidget)
