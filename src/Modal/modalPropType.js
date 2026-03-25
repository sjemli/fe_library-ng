import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

import { MODAL_SCOPE_TYPE } from './constants'

export default ImmutablePropTypes.contains({
  id: PropTypes.string,
  data: PropTypes.any,
  legacy: PropTypes.bool,
  scope: PropTypes.oneOf([
    MODAL_SCOPE_TYPE.SYSTEM,
    MODAL_SCOPE_TYPE.GENERAL,
  ]),
})
