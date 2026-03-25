import FormattedCurrency from '@leveris/library-formatted-currency'
import {
  LIB_LEADER_TYPE,
} from '@leveris/library-leaders'

import {
  UW_COLLATERAL_TYPE,
  UW_POLICY_COLLATERAL_PROPS,
  UW_PROPERTY_COLLATERAL_PROPS,
  UW_COLLATERAL_PROFILE_PROVIDER_PROPS,
} from '../../common/constants'

export const FORMATTER_PARAMS_CURRENCY = 'currencyCode'

/**
 * Retrieves collateral details widget leaders config
 *
 * @param {string} collateralType
 * @param {boolean} withStaticTitle
 *
 * @returns {Array}
 */
export const getCallateralDetailsLeadersConfig = (collateralType, withStaticTitle) => [
  ...(withStaticTitle
    ? [{
      id: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.NAME,
      prop: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.NAME,
    }]
    : []
  ),
  {
    id: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.TYPE,
    prop: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.TYPE,
  },
  {
    id: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.VALUE,
    prop: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.VALUE,
    type: LIB_LEADER_TYPE.CURRENCY,
    formatterParams: [
      [FORMATTER_PARAMS_CURRENCY],
      [FormattedCurrency.SIZE_MODIFIERS.S],
      true,
    ],
  },
  ...(collateralType === UW_COLLATERAL_TYPE.PROPERTY
    ? [
      {
        id: UW_PROPERTY_COLLATERAL_PROPS.PROPERTY_TYPE,
        prop: UW_PROPERTY_COLLATERAL_PROPS.PROPERTY_TYPE,
      },
      {
        id: UW_PROPERTY_COLLATERAL_PROPS.PROPERTY_STATUS,
        prop: UW_PROPERTY_COLLATERAL_PROPS.PROPERTY_STATUS,
      },
      {
        id: UW_PROPERTY_COLLATERAL_PROPS.COUNTRY,
        prop: UW_PROPERTY_COLLATERAL_PROPS.COUNTRY,
      },
      {
        id: UW_PROPERTY_COLLATERAL_PROPS.CITY,
        prop: UW_PROPERTY_COLLATERAL_PROPS.CITY,
      },
    ]
    : [
      {
        id: UW_POLICY_COLLATERAL_PROPS.POLICY_TYPE,
        prop: UW_POLICY_COLLATERAL_PROPS.POLICY_TYPE,
      },
      {
        id: UW_POLICY_COLLATERAL_PROPS.POLICY_NUMBER,
        prop: UW_POLICY_COLLATERAL_PROPS.POLICY_NUMBER,
      },
      {
        id: UW_POLICY_COLLATERAL_PROPS.EXPIRY_DATE,
        prop: UW_POLICY_COLLATERAL_PROPS.EXPIRY_DATE,
        type: LIB_LEADER_TYPE.DATE,
      },
      {
        id: UW_POLICY_COLLATERAL_PROPS.TERM,
        prop: UW_POLICY_COLLATERAL_PROPS.TERM,
      },
      {
        id: UW_POLICY_COLLATERAL_PROPS.INSURANCE_COMPANY,
        prop: UW_POLICY_COLLATERAL_PROPS.INSURANCE_COMPANY,
      },
      {
        id: UW_POLICY_COLLATERAL_PROPS.PREMIUM_AMMOUNT,
        prop: UW_POLICY_COLLATERAL_PROPS.PREMIUM_AMMOUNT,
      },
    ]
  ),
  {
    id: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.DESCRIPTION,
    prop: UW_COLLATERAL_PROFILE_PROVIDER_PROPS.DESCRIPTION,
  },
]
