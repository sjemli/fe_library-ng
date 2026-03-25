import React, { Fragment, memo } from 'react'
import { List, Map } from 'immutable'

import FormattedMessage from '@leveris/library-formatted-message'
import { GeneratedLeaders } from '@leveris/library-leaders'
import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'

import {
  UW_REQUESTED_LOAN_PROVIDER_PROPS,
  UW_DRAWDOWN_PROPS,
  UW_BANK_ACCOUNT_DETAILS_PROPS,
  UW_CURRENCY,
} from '../../common/constants'
import {
  UW_DRAWDOWN_LEADERS_CONFIG,
  UW_BANK_ACCOUNT_DETAILS_CONFIG,
  UW_PAYMENT_LEADERS_CONFIG,
  getAccountDetailsLeadersConfig,
} from '../../common/configs'
import {
  drawdownPropType,
  bankAccountDetailsPropType,
  paymentPropType,
} from '../../common/propTypes'
import messages from './messages'

const bem = createBem('uw-requested-loan-details-widget')

/**
 * Drawdown and payment widget
 *
 * @param {Object} props
 * @param {Immutable.Map} props.drawdown
 * @param {Immutable.Map} props.bankAccountDetails
 * @param {Immutable.Map} props.payment
 *
 * @returns {ReactElement}
 */
export const DrawdownAndPaymentWidget = ({ drawdown, bankAccountDetails, payment }) => {
  const drawdowns = bankAccountDetails.get(UW_BANK_ACCOUNT_DETAILS_PROPS.DRAWDOWNS, List())
  const bankAccountDetailsItem = drawdowns.reduce((acc, entry) => acc.merge({
    [`${entry.get(UW_DRAWDOWN_PROPS.BANK_CODE)} ${entry.get(UW_DRAWDOWN_PROPS.ACCOUNT_NUMBER)}`]:
      entry.get(UW_DRAWDOWN_PROPS.AMOUNT),
  }), Map({
    [UW_BANK_ACCOUNT_DETAILS_PROPS.CONSTRUCTION_DEPOT_INTERNAL_ACCOUNT]:
      bankAccountDetails.get(UW_BANK_ACCOUNT_DETAILS_PROPS.CONSTRUCTION_DEPOT_INTERNAL_ACCOUNT),
    currencyCode: UW_CURRENCY,
  }))
  const bankAccountDetailsLeadersConfig = getAccountDetailsLeadersConfig(
    drawdowns,
    messages[`leader-${UW_DRAWDOWN_PROPS.ACCOUNT_NUMBER}`],
  )

  return (
    <Widget
      className={bem()}
      title={<FormattedMessage {...messages.widgetTitle} />}
      modifiers={[
        Widget.WIDTH_MODIFIER[3],
        Widget.SCROLLABLE,
      ]}
    >
      <div className={bem('content')}>
        {drawdown.size > 0 && (
          <Fragment>
            <FormattedMessage {...messages.drawdown} tagName="h4" />
            <GeneratedLeaders
              className={bem('leaders', UW_REQUESTED_LOAN_PROVIDER_PROPS.DRAWDOWN)}
              leadersGroups={[UW_DRAWDOWN_LEADERS_CONFIG]}
              item={drawdown.merge({
                'currencyCode': UW_CURRENCY,
              })}
              messages={messages}
            />
          </Fragment>
        )}
        {bankAccountDetails.size > 0 && (
          <Fragment>
            <FormattedMessage {...messages.bankAccountDetails} tagName="h4" />
            <GeneratedLeaders
              className={bem('leaders', UW_REQUESTED_LOAN_PROVIDER_PROPS.BANK_ACCOUNT_DETAILS)}
              leadersGroups={[[
                ...bankAccountDetailsLeadersConfig,
                ...UW_BANK_ACCOUNT_DETAILS_CONFIG,
              ]]}
              item={bankAccountDetailsItem}
              messages={messages}
            />
          </Fragment>
        )}
        {payment.size > 0 && (
          <Fragment>
            <FormattedMessage {...messages.payment} tagName="h4" />
            <GeneratedLeaders
              className={bem('leaders', UW_REQUESTED_LOAN_PROVIDER_PROPS.PAYMENT)}
              leadersGroups={[UW_PAYMENT_LEADERS_CONFIG]}
              item={payment.merge({
                'currencyCode': UW_CURRENCY,
              })}
              messages={messages}
            />
          </Fragment>
        )}
      </div>
    </Widget>
  )
}

DrawdownAndPaymentWidget.propTypes = {
  drawdown: drawdownPropType,
  bankAccountDetails: bankAccountDetailsPropType,
  payment: paymentPropType,
}

DrawdownAndPaymentWidget.defaultProps = {
  drawdown: Map(),
  bankAccountDetails: Map(),
  payment: Map(),
}

export default memo(DrawdownAndPaymentWidget)
