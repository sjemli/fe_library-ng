import { isUndefined } from '@leveris/library-utils/common'

import messages from './messages'
import { convertBytesToMegabytes } from './utils'

/**
 * Validate if selected files has duplicates
 *
 * @param {Array.<File>} files
 * @returns {Object}
 */
export const validateFileNameUnique = (files = []) => {
  if (!Array.isArray(files)) {
    return
  }

  const duplicates = files.reduce((acc, file, index, arr) => {
    if (!acc.find(item => item.name === file.name) &&
      arr.findIndex(item => item.name === file.name) !== index) {
      return [
        ...acc,
        file.name,
      ]
    }
    return acc
  }, [])

  if (duplicates.length === 0) {
    return
  }

  return {
    message: messages.fileNameIsNotUnique,
    args: {
      fileNames: duplicates[0],
      shouldDisplayInList: true,
    },
  }
}

/**
 * Validate file sizes
 *
 * @param {number} sizeLimit
 * @returns {Object}
 */
export const validateFileSizes = sizeLimit => (files = []) => {
  if (!Array.isArray(files) || isUndefined(sizeLimit)) {
    return
  }

  const filesOverLimit = files.filter(file => file.size > sizeLimit)

  if (filesOverLimit.length > 0) {
    return {
      message: messages.fileSizeLimitExceeded,
      args: {
        maxRequestSizeMegabytes: convertBytesToMegabytes(sizeLimit),
        fileNames: filesOverLimit.map(file => file.name),
        shouldDisplayInList: true,
      },
    }
  }

}
