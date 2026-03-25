import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

export const residencyPropType = ImmutablePropTypes.mapContains({
  residency: PropTypes.string,
  address: PropTypes.string,
})
