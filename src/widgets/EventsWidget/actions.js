import { callApi } from '@leveris/platform-api'

import { triggerSubmit } from '@leveris/form'

import {
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_REQUEST,
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_SUCCESS,
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_ERROR,
  LIB_EVENTS_WIDGET_GET_EVENT_TYPES_RESET,
} from './constants'
import {
  getFormName,
} from './utils'

/**
 * Refresh events.
 * @param {string} entityType
 * @param {string} entityId
 * @returns {Object}
 */
export const refreshEvents = (entityType, entityId) => {
  return triggerSubmit(getFormName(entityType, entityId))
}

/**
 * Get event types
 * @param {string} entityType
 * @param {string} entityTypesEndpoint
 * @param {Object} entityTypesMethodParams
 * @returns {Object}
 */
export const getEventTypes = (
  entityType,
  entityTypesEndpoint,
  entityTypesMethodParams,
) => callApi({
  endpoint: entityTypesEndpoint,
  params: entityTypesMethodParams,
  actions: {
    request: LIB_EVENTS_WIDGET_GET_EVENT_TYPES_REQUEST,
    success: LIB_EVENTS_WIDGET_GET_EVENT_TYPES_SUCCESS,
    error: LIB_EVENTS_WIDGET_GET_EVENT_TYPES_ERROR,
  },
  body: {
    filter: {
      entityType,
    },
  },
}, {
  entityType,
})

/**
 * Reset event types
 * @param {string} entityType
 * @returns {Object}
 */
export const resetEventTypes = entityType => ({
  type: LIB_EVENTS_WIDGET_GET_EVENT_TYPES_RESET,
  entityType,
})
