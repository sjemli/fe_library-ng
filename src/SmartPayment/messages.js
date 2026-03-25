/* eslint-disable max-len */
import { defineMessages } from 'react-intl'

import { PAYEE_TYPES } from './constants'

export default defineMessages({
  payeeType: {
    id: 'library.smartPayment.payeeType',
    description: 'Smart Payment form input name',
    defaultMessage: 'Payee type',
  },
  [`payeeType-${PAYEE_TYPES.PERSONAL}`]: {
    id: 'pay.extPayWizard.additionalDetails.payeeTypePersonal',
    description: 'Radio button label',
    defaultMessage: 'Personal',
  },
  [`payeeType-${PAYEE_TYPES.BUSINESS}`]: {
    id: 'pay.extPayWizard.additionalDetails.payeeTypeBusiness',
    description: 'Radio button label',
    defaultMessage: 'Business',
  },
})
