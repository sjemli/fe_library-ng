import {
  MODAL_SHOW,
  MODAL_HIDE,
  MODALS_HIDE,
  MODAL_SET_SCOPE,
  MODAL_SCOPE_TYPE,
} from './constants'

/**
 * Show modal
 * @param {string} modalId
 * @param {*} data
 * @return {Object}
 */
export const showModal = (modalId, data) => {

  // @LEGACY temporary legacy support until we migrate all modals
  const legacy = typeof modalId === 'object'

  // @LEGACY - keep modalId and data when legacy support removed
  return {
    type: MODAL_SHOW,
    modalId: legacy ? 'LEGACY' : modalId,
    data: legacy ? modalId : data,
    legacy,
  }
}

/**
 * Hide modal
 * @param {String} [modalId]
 * @return {Object}
 */
export const hideModal = modalId => ({
  type: MODAL_HIDE,
  modalId,
})

/**
 * Hide modals
 * @param {string} [scope=GENERAL]
 * @return {Object}
 */
export const hideModals = (scope = MODAL_SCOPE_TYPE.GENERAL) => ({
  type: MODALS_HIDE,
  scope,
})

/**
 * Set modal scope
 * @param {String} [modalId]
 * @param {string} [scope=GENERAL]
 * @return {Object}
 */
export const setModalScope = (modalId, scope = MODAL_SCOPE_TYPE.GENERAL) => ({
  type: MODAL_SET_SCOPE,
  modalId,
  scope,
})
