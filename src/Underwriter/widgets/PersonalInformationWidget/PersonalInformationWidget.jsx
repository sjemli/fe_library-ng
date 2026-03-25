import React, { memo } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import { GeneratedLeaders } from '@leveris/library-leaders'
import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'

import { UW_APPLICANT_LEGAL_TYPES } from '../../common/constants'
import {
  UW_INDIVIDUAL_INFORMATION_LEADERS_CONFIG,
  UW_BUSINESS_INFORMATION_LEADERS_CONFIG,
} from './constants'
import messages from './messages'
import { personalInformationPropType } from './propTypes'

const bem = createBem('uw-applicant-personal-information-widget')

/**
 * Applicant widget
 *
 * @param {Object} props
 * @param {Immutable.Map} props.data
 * @param {string} props.legalType
 *
 * @returns {ReactElement}
 */
export const PersonalInformationWidget = ({ data, legalType }) => (
  <Widget
    className={bem()}
    title={<FormattedMessage {...messages.widgetTitle} />}
    modifiers={[
      Widget.WIDTH_MODIFIER[3],
    ]}
  >
    <GeneratedLeaders
      className={bem('leaders')}
      leadersGroups={[[
        ...(legalType === UW_APPLICANT_LEGAL_TYPES.BUSINESS
          ? UW_BUSINESS_INFORMATION_LEADERS_CONFIG
          : UW_INDIVIDUAL_INFORMATION_LEADERS_CONFIG
        ),
      ]]}
      item={data}
      messages={messages}
    />
  </Widget>
)

PersonalInformationWidget.propTypes = {
  data: personalInformationPropType.isRequired,
  legalType: PropTypes.string.isRequired,
}

export default memo(PersonalInformationWidget)
