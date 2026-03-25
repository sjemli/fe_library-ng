import { Map } from 'immutable'
import { createSelector } from 'reselect'

import { getModal } from '@leveris/library-modal'

/**
 * Confirmation modal getter
 * @param {Object} state
 * @param {Object} ownProps
 * @param {string} ownProps.id
 * @return {Immutable.Map}
 */
const getConfirmationModal = (state, { id }) => getModal(state, id, Map())

export default createSelector([
  getConfirmationModal,
], confirmationModal => ({
  confirmationModal,
}))
