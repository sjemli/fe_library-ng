import { prefixedRelativeUrl } from '@leveris/library-utils/common'
import { synchronizeTime } from '@leveris/library-utils/time'

import {
  AS_SYNCHRONIZE_TIME,
  AS_INIT_CURRENT_TIME_ENDPOINT,
} from './constants'

export default () => next => action => {
  if (action.type === AS_SYNCHRONIZE_TIME) {
    synchronizeTime(
      prefixedRelativeUrl(AS_INIT_CURRENT_TIME_ENDPOINT),
    )
  } else {
    return next(action)
  }
}
