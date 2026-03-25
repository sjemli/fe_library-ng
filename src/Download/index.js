import Download from './Download'
import {
  prolongDownloadTokens,
  registerDownloadToken,
  removeDownloadToken,
  downloadFileAs,
} from './actions'
import {
  getDownloadProps,
  createCombinedId,
  createDownloadUrl,
  getDmsEndpoints,
} from './utils'

import reducer, {
  REDUCER_NAME,
} from './reducer'

import {
  LIB_DOWNLOAD_PROPS,
} from './constants'

import middleware from './middleware'

export {
  REDUCER_NAME,
  reducer,
  Download,
  prolongDownloadTokens,
  registerDownloadToken,
  removeDownloadToken,
  getDownloadProps,
  createCombinedId,
  createDownloadUrl,
  downloadFileAs,
  LIB_DOWNLOAD_PROPS as FILE_PROPS,
  middleware,
  getDmsEndpoints,
}

export default Download
