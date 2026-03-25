import { createSelector } from 'reselect'

import { getModuleLoadedStatus } from '@leveris/platform-modules'

export default createSelector([
  getModuleLoadedStatus,
], moduleLoadedStatus => ({
  moduleLoadedStatus,
}))
