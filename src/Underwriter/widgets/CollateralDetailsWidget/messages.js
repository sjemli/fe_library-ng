import { defineMessages } from 'react-intl'

import {
  UW_COLLATERAL_PROFILE_PROVIDER_PROPS,
  UW_PROPERTY_COLLATERAL_PROPS,
  UW_POLICY_COLLATERAL_PROPS,
} from '../../common/constants'

export default defineMessages({
  widgetStaticTitle: {
    id: 'uw.applicationDetails.widget.collateral.details.widgetStaticTitle',
    description: 'Underwriting application collateral details widget static title',
    defaultMessage: 'Collateral',
  },
  widgetTitle: {
    id: 'uw.applicationDetails.widget.collateral.details.widgetTitle',
    description: 'Underwriting application collateral details widget title',
    defaultMessage: '{collateralName}',
  },
  [`leader-${UW_COLLATERAL_PROFILE_PROVIDER_PROPS.NAME}`]: {
    id: 'uw.collateralDetails.widget.leader.name',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Name',
  },
  [`leader-${UW_COLLATERAL_PROFILE_PROVIDER_PROPS.TYPE}`]: {
    id: 'uw.collateralDetails.widget.leader.type',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Type',
  },
  [`leader-${UW_COLLATERAL_PROFILE_PROVIDER_PROPS.VALUE}`]: {
    id: 'uw.collateralDetails.widget.leader.value',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Value',
  },
  [`leader-${UW_COLLATERAL_PROFILE_PROVIDER_PROPS.DESCRIPTION}`]: {
    id: 'uw.collateralDetails.widget.leader.description',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Description',
  },
  [`leader-${UW_PROPERTY_COLLATERAL_PROPS.PROPERTY_TYPE}`]: {
    id: 'uw.collateralDetails.widget.leader.propertyType',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Property type',
  },
  [`leader-${UW_PROPERTY_COLLATERAL_PROPS.PROPERTY_STATUS}`]: {
    id: 'uw.collateralDetails.widget.leader.propertyStatus',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Property status',
  },
  [`leader-${UW_PROPERTY_COLLATERAL_PROPS.COUNTRY}`]: {
    id: 'uw.collateralDetails.widget.leader.country',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Country',
  },
  [`leader-${UW_PROPERTY_COLLATERAL_PROPS.CITY}`]: {
    id: 'uw.collateralDetails.widget.leader.city',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'City',
  },
  [`leader-${UW_POLICY_COLLATERAL_PROPS.POLICY_TYPE}`]: {
    id: 'uw.collateralDetails.widget.leader.policyType',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Policy type',
  },
  [`leader-${UW_POLICY_COLLATERAL_PROPS.POLICY_NUMBER}`]: {
    id: 'uw.collateralDetails.widget.leader.policyNumber',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Policy number',
  },
  [`leader-${UW_POLICY_COLLATERAL_PROPS.EXPIRY_DATE}`]: {
    id: 'uw.collateralDetails.widget.leader.expiryDate',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Expiry date',
  },
  [`leader-${UW_POLICY_COLLATERAL_PROPS.TERM}`]: {
    id: 'uw.collateralDetails.widget.leader.term',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Policy term in months',
  },
  [`leader-${UW_POLICY_COLLATERAL_PROPS.INSURANCE_COMPANY}`]: {
    id: 'uw.collateralDetails.widget.leader.insuranceCompany',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Insurance company',
  },
  [`leader-${UW_POLICY_COLLATERAL_PROPS.PREMIUM_AMMOUNT}`]: {
    id: 'uw.collateralDetails.widget.leader.premiumAmmount',
    description: 'Underwriting application collateral details leader label',
    defaultMessage: 'Premium ammount',
  },
})
