import { AS_API_REQUEST_SUCCESS } from '@leveris/platform-api'

import {
  LIB_DOWNLOAD_FILE_AS,
} from './constants'

const ATTACHMENT_RE = /^ *attachment; *filename\*?=/
/**
 * Download file
 * @param {*} data
 * @param {string} name
 * @param {string} contentType
 * @returns {Promise}
 */
const download = (data, name, contentType) => {
  const link = document.createElement('a')
  const file = new Blob(
    [data],
    contentType && { type: contentType }
  )

  link.href = window.URL.createObjectURL(file)
  link.download = name
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(link.href)
  return Promise.resolve(data)
}

/**
 * Download middleware
 * @returns {Function}
 */
export default () => next => action => {
  if (action.type === AS_API_REQUEST_SUCCESS) {
    const headers = action.headers
    const contentDisposition = headers['content-disposition'] || ''

    if (action.downloadFileAs) {
      return download(
        action.payload,
        action.downloadFileAs,
        action.downloadFileContentType,
      )
    } else if (contentDisposition.match(ATTACHMENT_RE) && !action.skipDownload) {
      const match = contentDisposition.match(/filename\*?=([^ ;]*)/)

      const name = match
        ? match[1]
        : 'unknown'

      return download(action.payload, name, headers['content-type'])
    }
  }

  if (action.type === LIB_DOWNLOAD_FILE_AS) {
    const {
      content,
      fileName,
      contentType,
    } = action.payload

    return download(content, fileName, contentType)
  }

  return next(action)
}
