import {
  createSelectorCreator,
  defaultMemoize,
} from 'reselect'

import {
  API_STATE_NAMES,
} from './reducer'
import { shallowCompare, objectValues } from './object'

const API_STATE_NAMES_KEYS = objectValues(API_STATE_NAMES)

/**
 * Shallow eqal api state object
 * @param {Object} a
 * @param {Object} b
 * @return {boolean}
 */
const isApiEqual = (a, b) => shallowCompare(API_STATE_NAMES_KEYS, a, b)

/**
 * Create selector with checking and compare API state object
 * @return {function}
 */
export const createApiSelector = createSelectorCreator(
  defaultMemoize,
  isApiEqual
)
