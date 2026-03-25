import React, { memo } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import Widget from '@leveris/library-widget'
import { GeneratedLeaders } from '@leveris/library-leaders'
import { createBem } from '@leveris/library-utils/bem'

import messages from './messages'
import {
  UW_COLLATERAL_PROFILE_PROVIDER_PROPS,
  UW_CURRENCY,
} from '../../common/constants'
import { collateralPropType } from '../../common/propTypes'
import {
  getCallateralDetailsLeadersConfig,
  FORMATTER_PARAMS_CURRENCY,
} from './configs'

const bem = createBem('uw-application-collateral-details-widget')

/**
 * Collateral details widget
 *
 * @param {Object} props
 * @param {Immutable.Map} props.data
 * @param {boolean} props.withStaticTitle
 *
 * @returns {ReactElement}
 */
export const CollateralDetailsWidget = ({ data, withStaticTitle }) => {
  const collateralType = data.get(UW_COLLATERAL_PROFILE_PROVIDER_PROPS.TYPE)
  const collateralName = data.get(UW_COLLATERAL_PROFILE_PROVIDER_PROPS.NAME)

  const title = withStaticTitle
    ? <FormattedMessage {...messages.widgetStaticTitle} />
    : (
      <FormattedMessage
        {...messages.widgetTitle}
        values={{
          collateralName,
        }}
      />
    )

  return (
    <Widget
      className={bem()}
      title={title}
      modifiers={[
        Widget.WIDTH_MODIFIER[3],
        Widget.SCROLLABLE,
      ]}
    >
      <GeneratedLeaders
        className={bem('leaders')}
        leadersGroups={[[
          ...getCallateralDetailsLeadersConfig(collateralType, withStaticTitle),
        ]]}
        item={
          data.merge(
            { [FORMATTER_PARAMS_CURRENCY]: UW_CURRENCY }
          )
        }
        messages={messages}
      />
    </Widget>
  )
}

CollateralDetailsWidget.propTypes = {
  data: collateralPropType.isRequired,
  withStaticTitle: PropTypes.bool.isRequired,
}

CollateralDetailsWidget.defaultProps = {
  withStaticTitle: false,
}

export default memo(CollateralDetailsWidget)

