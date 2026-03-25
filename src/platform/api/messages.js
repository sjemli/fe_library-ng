/* eslint-disable max-len */
import { defineMessages } from 'react-intl'

export default defineMessages({
  serverGenericError: {
    id: 'api.error.generic',
    description: 'Generic message for user when there was unexpected server error',
    defaultMessage: 'There was a problem with server, please try again later.',
  },
  serverGenericErrorWithId: {
    id: 'api.error.genericWithId',
    description: 'Generic message for debugging',
    defaultMessage: 'There was a problem with server, please try again later. Error code: {idCall}',
  },
  payloadModelValidationError: {
    id: 'api.error.payloadModelValidation',
    description: 'Generic message for payload validation error',
    defaultMessage: 'We are very sorry, but we have noticed some errors while processing this page. Our engineers are doing their best to solve them as soon as possible.',
  },
})
