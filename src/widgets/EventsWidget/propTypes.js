import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

export const eventPropType = ImmutablePropTypes.contains({
  createdAt: PropTypes.string.isRequired,
  createdByIdCif: PropTypes.string,
  createdByName: PropTypes.string,
  creatorType: PropTypes.string,
  entityType: PropTypes.string,
  entityId: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  id: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
  info: PropTypes.string,
  type: PropTypes.string.isRequired,
})

