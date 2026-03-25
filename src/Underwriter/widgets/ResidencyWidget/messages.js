import { defineMessages } from 'react-intl'

import {
  UW_APPLICANT_PROFILE_PROVIDER_PROPS,
  UW_APPLICANT_PARTY_INDIVIDUAL_PROPS,
} from '../../common/constants'

export default defineMessages({
  widgetTitle: {
    id: 'uw.applicantDetails.widget.residency.widgetTitle',
    description: 'Underwriting application applicant residency widget title',
    defaultMessage: 'Residency',
  },
  [`leader-${UW_APPLICANT_PROFILE_PROVIDER_PROPS.ADDRESS}`]: {
    id: 'uw.applicantDetails.widget.residency.leader.ddress',
    description: 'Underwriting application applicant residency provider leader',
    defaultMessage: 'Address',
  },
  [`leader-${UW_APPLICANT_PARTY_INDIVIDUAL_PROPS.RESIDENCY}`]: {
    id: 'uw.applicantDetails.widget.residency.leader.residency',
    description: 'Underwriting application applicant residency provider leader',
    defaultMessage: 'Residence',
  },
})
