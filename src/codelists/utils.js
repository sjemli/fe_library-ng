import ImmutablePropTypes from 'react-immutable-proptypes'
import PropTypes from 'prop-types'
import { OrderedMap, Map } from 'immutable'

import { apiStatePropType } from '@leveris/library-utils/reducer'

/**
 * Get data from codelists
 * @param {Immutable.OrderedMap} codelists
 * @param {Object} endpoint
 * @return {Object}
 */
export const getCodeList = (codelists, endpoint) => {
  return {
    data: codelists.getIn([endpoint.path, 'data'], OrderedMap()),
    apiState: codelists.getIn([endpoint.path, 'apiState'], Map()).toJS(),
  }
}

export const codelistsPropType = ImmutablePropTypes.mapOf(
  ImmutablePropTypes.mapContains({
    apiState: apiStatePropType,
    data: ImmutablePropTypes.orderedMapOf(
      ImmutablePropTypes.mapContains({
        code: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
      }),
      PropTypes.string,
    ),
  }),
  PropTypes.string,
)
