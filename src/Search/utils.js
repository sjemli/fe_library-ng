import { ITERATION_STEP } from './constants'

/**
 * Split ids for pagination
 * @param {Array.<string>} ids
 * @param {number} [page]
 * @param {number} [iteration]
 * @return {Array.<string>}
 */
export const paginateIds = (ids, page = 0, iteration = ITERATION_STEP) => {
  const begin = page * iteration
  const end = begin + iteration

  return ids.slice(begin, end)
}

