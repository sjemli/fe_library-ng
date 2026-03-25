import { createSelector } from 'reselect'

import {
  getModuleReady,
} from '@leveris/platform-modules'
import {
  rightsStateSelector,
} from '@leveris/platform-rights'

/**
 * Module selector for application
 */
export default createSelector([
  getModuleReady,
  rightsStateSelector,
], (ready, rights) => ({
  ready,
  rights,
}))

