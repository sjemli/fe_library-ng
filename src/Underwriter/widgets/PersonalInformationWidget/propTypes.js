import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

export const personalInformationPropType = ImmutablePropTypes.mapContains({
  name: PropTypes.string,
  fullName: PropTypes.string,
  organizationLegalForm: PropTypes.string,
  gender: PropTypes.string,
  birthDate: PropTypes.string,
  nationality: PropTypes.string,
  maritalStatus: PropTypes.string,
})
