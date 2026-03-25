import React, { memo } from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'

import FormattedMessage from '@leveris/library-formatted-message'
import { GeneratedLeaders } from '@leveris/library-leaders'
import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'

import { UW_CURRENCY } from '../../common/constants'
import { UW_LOAN_DETAILS_LEADERS_CONFIG } from './constants'
import messages from './messages'

const bem = createBem('uw-requested-loan-details-widget')

/**
 * Loan details widget
 *
 * @param {Object} props
 * @param {Immutable.Map} props.data
 *
 * @returns {ReactElement}
 */
export const LoanDetailsWidget = ({ data }) => (
  <Widget
    className={bem()}
    title={<FormattedMessage {...messages.widgetTitle} />}
    modifiers={[
      Widget.WIDTH_MODIFIER[3],
    ]}
  >
    <GeneratedLeaders
      className={bem('leaders')}
      leadersGroups={[UW_LOAN_DETAILS_LEADERS_CONFIG]}
      item={data.merge({
        'currencyCode': UW_CURRENCY,
      })}
      messages={messages}
    />
  </Widget>
)

LoanDetailsWidget.propTypes = {
  data: ImmutablePropTypes.map.isRequired,
}

export default memo(LoanDetailsWidget)
