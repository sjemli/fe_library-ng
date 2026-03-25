import { createSelector } from 'reselect'

import {
  getVerifyStepApiStateObject,
  getLastUpdate,
} from '../common/authorization/selectors'

export default createSelector([
  getVerifyStepApiStateObject,
  getLastUpdate,
], (
  verifyStepApiStateObject,
  lastUpdate
) => ({
  lastUpdate,
  ...verifyStepApiStateObject,
}))
