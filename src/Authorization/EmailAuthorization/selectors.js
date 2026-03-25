import { createSelector } from 'reselect'

import {
  getAditionalStepInformation,
} from '../common/authorization/selectors'

export default createSelector([
  getAditionalStepInformation,
], aditionalInformation => ({
  phoneNumber: aditionalInformation.get('notificationDestination'),
}))
