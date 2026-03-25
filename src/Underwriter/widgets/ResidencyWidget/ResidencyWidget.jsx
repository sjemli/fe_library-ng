import React, { memo } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import { GeneratedLeaders } from '@leveris/library-leaders'
import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'

import {
  UW_APPLICANT_PROFILE_PROVIDER_PROPS,
  UW_APPLICANT_PARTY_INDIVIDUAL_PROPS,
  UW_APPLICANT_LEGAL_TYPES,
} from '../../common/constants'
import messages from './messages'
import { residencyPropType } from './propTypes'

const bem = createBem('uw-applicant-residency-widget')

/**
 * Applicant widget
 *
 * @param {Object} props
 * @param {Immutable.Map} props.data
 * @param {string} props.legalType
 *
 * @returns {ReactElement}
 */
export const ResidencyWidget = ({ data, legalType }) => {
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
        leadersGroups={[[
          {
            id: UW_APPLICANT_PROFILE_PROVIDER_PROPS.ADDRESS,
            prop: UW_APPLICANT_PROFILE_PROVIDER_PROPS.ADDRESS,
          },
          ...(legalType === UW_APPLICANT_LEGAL_TYPES.BUSINESS
            ? []
            : [{
              id: UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.RESIDENCY,
              prop: UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.RESIDENCY,
            }]
          ),
        ].filter(Boolean)]}
        item={data}
        messages={messages}
      />
    </Widget>
  )
}

ResidencyWidget.propTypes = {
  data: residencyPropType.isRequired,
  legalType: PropTypes.string.isRequired,
}

export default memo(ResidencyWidget)
