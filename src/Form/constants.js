import { FORM_REDUCER_LOCATION } from '@leveris/library-utils/forms'

export {
  FORM_REDUCER_LOCATION,
}

export const LDB_LIB_FORM_CONFLICT_RESET = 'LDB_LIB_FORM_CONFLICT_RESET'
export const LIB_FORM_MW_VALIDATION_ERROR = 'LIB_FORM_MW_VALIDATION_ERROR'

import {
  fieldTypes,
  fieldTypeMappings,
} from '@leveris/library-generated-form'

if (process.env.NODE_ENV === 'development') {
  /* eslint-disable no-console, max-len */
  console.warn('DEPRECATED: @leveris/library-form/constants')
  console.warn('For fieldTypes and fieldTypeMappings use @leveris/library-generated-form')
  /* eslint-enable no-console, max-len */
}

export {
  fieldTypes,
  fieldTypeMappings,
}
