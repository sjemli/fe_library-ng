import { defineMessages } from 'react-intl'

import { UW_APPLICANT_PROFILE_PROVIDER_PROPS } from '../../common/constants'

export default defineMessages({
  widgetTitle: {
    id: 'uw.applicantDetails.widget.contactInformation.widgetTitle',
    description: 'Underwriting application applicant contact information widget title',
    defaultMessage: 'Contact information',
  },
  [`leader-${UW_APPLICANT_PROFILE_PROVIDER_PROPS.EMAIL}`]: {
    id: 'uw.applicantDetails.widget.contactInformation.leader.email',
    description: 'Underwriting application applicant contact information provider leader',
    defaultMessage: 'Email',
  },
  [`leader-${UW_APPLICANT_PROFILE_PROVIDER_PROPS.PHONE}`]: {
    id: 'uw.applicantDetails.widget.contactInformation.leader.phone',
    description: 'Underwriting application applicant contact information provider leader',
    defaultMessage: 'Phone',
  },
})
