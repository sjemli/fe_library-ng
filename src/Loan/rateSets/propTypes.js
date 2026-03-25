import PropTypes from 'prop-types'
import { apiStatePropType } from '@leveris/library-utils/reducer'

export const rateSetsPropType = PropTypes.shape({
  apiState: apiStatePropType,
  getRateTypes: PropTypes.func.isRequired,
  calculateRate: PropTypes.func.isRequired,
  getDimensions: PropTypes.func.isRequired,
})
