import { MEBIBYTE } from '@leveris/library-common/constants/general'
import { round } from '@leveris/library-utils/math'

const FILE_SIZE_LIMIT_PRECISION = 2

/**
 * Converts bytes to megabytes
 *
 * @param {number} bytes
 * @returns {number}
 */
export const convertBytesToMegabytes = bytes => round(bytes / MEBIBYTE, FILE_SIZE_LIMIT_PRECISION)
