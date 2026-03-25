import { connect } from 'react-redux'
import { createSelector } from 'reselect'

import { getEnvironment } from '@leveris/platform-core/environment'

import GoogleStaticMap from './GoogleStaticMap'

/**
 * Get api key from enviroment
 * @param {Object} state
 * @return {string}
 */
const getGoogleApiKey = state => getEnvironment(state, 'google_api_key')

export {
  GoogleStaticMap,
}

export default connect(
  createSelector([ getGoogleApiKey ], token => ({ token }))
)(GoogleStaticMap)
