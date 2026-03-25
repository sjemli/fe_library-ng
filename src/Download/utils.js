import { Iterable } from 'immutable'

import { LIBRARY_DOWNLOAD } from '@leveris/library-common/constants/shared'
import { isPlainObject } from '@leveris/library-utils/object'
import { prefixedRelativeUrl, isEmptyString, isNil } from '@leveris/library-utils/common'
import { getSharedConfig } from '@leveris/platform-shared'

import { LIB_DOWNLOAD_PROPS } from './constants'

import { REDUCER_NAME } from './reducer'

/**
 * Take props download component needs from an object/map
 *
 * @param {Objet|Immutable.map} obj
 * @returns {Object}
 */
export const getDownloadProps = obj => {
  if (Iterable.isIterable(obj)) {
    return {
      [LIB_DOWNLOAD_PROPS.FILE_ID]: obj.get(LIB_DOWNLOAD_PROPS.FILE_ID, ''),
      [LIB_DOWNLOAD_PROPS.DOCUMENT_ID]: obj.get(LIB_DOWNLOAD_PROPS.DOCUMENT_ID, ''),
      [LIB_DOWNLOAD_PROPS.DOWNLOAD_TOKEN]: obj.get(LIB_DOWNLOAD_PROPS.DOWNLOAD_TOKEN, ''),
    }

  } else if (isPlainObject(obj)) {
    return {
      [LIB_DOWNLOAD_PROPS.FILE_ID]: obj[LIB_DOWNLOAD_PROPS.FILE_ID] || '',
      [LIB_DOWNLOAD_PROPS.DOCUMENT_ID]: obj[LIB_DOWNLOAD_PROPS.DOCUMENT_ID] || '',
      [LIB_DOWNLOAD_PROPS.DOWNLOAD_TOKEN]: obj[LIB_DOWNLOAD_PROPS.DOWNLOAD_TOKEN] || '',
    }

  } else {
    return {
      [LIB_DOWNLOAD_PROPS.FILE_ID]: '',
      [LIB_DOWNLOAD_PROPS.DOCUMENT_ID]: '',
      [LIB_DOWNLOAD_PROPS.DOWNLOAD_TOKEN]: '',
    }
  }
}

/**
 * Creates a key used to store download token in download state
 *
 * @param {string} documentId
 * @param {string} fileId
 * @returns {string}
 */
export const createCombinedId = (documentId, fileId) => `${documentId}${fileId}`

/**
 * Retrieve dms endpoints from shared state
 *
 * @param {Immutable.Map} state
 * @returns {Object}
 */
export const getDmsEndpoints = state => {
  const {
    dmsEndpoints,
  } = getSharedConfig(state, LIBRARY_DOWNLOAD)

  if (isNil(dmsEndpoints)) {
    // eslint-disable-next-line
    console.warn(`${LIBRARY_DOWNLOAD}: DMS endpoints weren't found in the shared state. Please check platfrom-backoffice or platfrom-ib shared configuration.`)
    return {}
  }

  return dmsEndpoints
}

/**
 * Function creates relative URL to file
 *
 * @param {Immutable.Map} state
 * @param {Object} downloadEndpoint
 * @returns {string}
 */
export const createDownloadUrl = state => combineId => {
  const token = state.library[REDUCER_NAME].getIn(['tokens', combineId, 'downloadToken'])
  const endpoints = getDmsEndpoints(state)

  if (isEmptyString(token)) {
    return
  }

  return prefixedRelativeUrl(
    ((endpoints.getTokensDownloadFile || {}).path || '').replace('{token}', token)
  )
}
