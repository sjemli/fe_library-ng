import { fromJS } from 'immutable'
import {
  isDefined,
  isUndefined,
  isNil,
  isFunction,
} from '@leveris/library-utils/common'

import {
  CUSTOM_DYNAMIC_RIGHT,
} from './constants'
import { reportError, ERROR_CATEGORY } from '@leveris/library-utils/errors'

import { REDUCER_NAME } from './reducer'

/**
 * Get rights from state
 * @param {Object} state
 * @return {Object}
 */
export const getRightsFromState = state => state.root[REDUCER_NAME]

/**
 * Create right checker
 * @param {Object} rights Rights from mice
 * @return {function}
 */
export const getCheckRights = rights => {

  /**
   * Check right
   * @param {string} rightsSegment Segment name
   * @param {string|Array} requiredRight Checked right
   * @return {boolean}
   */
  const checkRights = (rightsSegment, requiredRight) => {
    const segmentRights = rights && rightsSegment && rights.get(rightsSegment)

    if (rightsSegment === CUSTOM_DYNAMIC_RIGHT && isFunction(requiredRight)) {
      return requiredRight(rights)
    // eslint-disable-next-line no-undef
    } else if (isNil(requiredRight) && arguments.length <= 1) {
      return isDefined(segmentRights)
    } else if (Array.isArray(requiredRight)) {
      return requiredRight.every(right => (segmentRights && segmentRights.includes(right)))
    } else if (isDefined(segmentRights)) {
      return segmentRights.includes(requiredRight)
    } else {
      if (isUndefined(rightsSegment)) {
        // Throw error for stack
        try {
          // eslint-disable-next-line max-len
          throw new Error(`checkRights function: Not found correct right for rightSegment '${rightsSegment}'`)
        } catch (error) {
          const {
            stack,
            message,
          } = error
          // Log to server
          reportError(
            ERROR_CATEGORY.APP,
            message,
            stack,
            {
              rightsSegment,
              requiredRight,
              segmentRights,
            }
          )
        }
      }
      return false
    }
  }

  return checkRights
}

/**
 * Create prefix for entity result
 * @param {Object} endpoint
 * @param {string|number} id
 * @return {string}
 */
export const createEntityPrefix = (endpoint, id) => {
  return JSON.stringify({ endpoint, id })
}

/**
 * Get id from props
 * @param {Object} props
 * @param {Object} options
 * @param {string|array} options.idPropName
 * @return {string|number}
 */
export const getIdFromProps = (props, options) => {
  const {
    idPropName = 'id',
  } = options

  if (Array.isArray(idPropName) === false) {
    return props[idPropName]
  }
  if (Array.isArray(idPropName) && idPropName.length === 1) {
    return props[idPropName[0]]
  }

  // propName is path
  const path = idPropName.slice(1)
  // create immutable from structure under first key of path
  // this is optimisation to not create immutable from whole props
  const prop = fromJS(props[idPropName[0]])
  return prop.getIn(path)
}
