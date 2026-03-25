import { LIB_EVENTS_WIDGET_FORM } from './constants'

/**
 * Generate events widget form name for given entity
 * @param {string} entityType
 * @param {string} entityId
 * @returns {string}
 */
export const getFormName = (entityType, entityId) => {
  return `${LIB_EVENTS_WIDGET_FORM}-${entityType}-${entityId}`
}
