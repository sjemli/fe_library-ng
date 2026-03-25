import ImmutablePropTypes from 'react-immutable-proptypes'
import PropTypes from 'prop-types'

import {
  ACCOUNT_NUMBER_PROP_NAMES,
} from './constants'

export const accountNumberPropType = ImmutablePropTypes.mapContains({
  [ACCOUNT_NUMBER_PROP_NAMES.ACCOUNT_NUMBER]: PropTypes.string.isRequired,
  [ACCOUNT_NUMBER_PROP_NAMES.BANK_CODE]: PropTypes.string,
  [ACCOUNT_NUMBER_PROP_NAMES.FORMAT_CODE]: PropTypes.string,
})
