import { defineMessages } from 'react-intl'

import {
  UW_APPLICANT_INDIVIDUAL_NAME_PROPS,
  UW_APPLICANT_PARTY_INDIVIDUAL_PROPS,
  UW_APPLICANT_PARTY_BUSINESS_PROPS,
} from '../../common/constants'

export default defineMessages({
  widgetTitle: {
    id: 'uw.applicantDetails.widget.personalInformation.widgetTitle',
    description: 'Underwriting application applicant personal information widget title',
    defaultMessage: 'Personal information',
  },
  [`leader-${UW_APPLICANT_INDIVIDUAL_NAME_PROPS.FULL_NAME}`]: {
    id: 'uw.applicantDetails.widget.personalInformation.leader.fullName',
    description: 'Underwriting application applicant personal information provider leader',
    defaultMessage: 'Full name',
  },
  [`leader-${UW_APPLICANT_PARTY_BUSINESS_PROPS.NAME}`]: {
    id: 'uw.applicantDetails.widget.personalInformation.leader.name',
    description: 'Underwriting application applicant personal information provider leader',
    defaultMessage: 'Name',
  },
  [`leader-${UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.GENDER}`]: {
    id: 'uw.applicantDetails.widget.personalInformation.leader.gender',
    description: 'Underwriting application applicant personal information provider leader',
    defaultMessage: 'Gender',
  },
  [`leader-${UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.BIRTH_DATE}`]: {
    id: 'uw.applicantDetails.widget.personalInformation.leader.birthDate',
    description: 'Underwriting application applicant personal information provider leader',
    defaultMessage: 'Date of birth',
  },
  [`leader-${UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.NATIONALITY}`]: {
    id: 'uw.applicantDetails.widget.personalInformation.leader.nationality',
    description: 'Underwriting application applicant personal information provider leader',
    defaultMessage: 'Nationality',
  },
  [`leader-${UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.MARITAL_STATUS}`]: {
    id: 'uw.applicantDetails.widget.personalInformation.leader.maritalStatus',
    description: 'Underwriting application applicant personal information provider leader',
    defaultMessage: 'Marital status',
  },
  [`leader-${UW_APPLICANT_PARTY_BUSINESS_PROPS.ORGANIZATION_LEGAL_FORM}`]: {
    id: 'uw.applicantDetails.widget.personalInformation.leader.organizationLegalForm',
    description: 'Underwriting application applicant personal information provider leader',
    defaultMessage: 'Organization legal form',
  },
})
