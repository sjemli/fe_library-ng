import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

export const contactInformationPropType = ImmutablePropTypes.mapContains({
  email: PropTypes.string,
  phone: PropTypes.string,
})
