import { createSelector } from 'reselect'
import { Map } from 'immutable'

import { getData } from './reducer'

/**
 * Modal getter
 * @param {Object} state
 * @param {string|number} id
 * @param {*} [defaultProps]
 * @return {Immutable.Map}
 */
export const getModal = (state, id, defaultProps) => getData(state).get(id, defaultProps)

/**
 * Has any saved modal window
 * @param {Object} state
 * @return {boolean} false if not set any modal
 */
export const hasAnyModal = state => getData(state).isEmpty() === false

/**
 * Modal type getter
 * @param {Object} state
 * @param {Object} ownProps
 * @param {string|number} ownProps.id
 * @return {string}
 */
const getModalType = (state, { id }) => getModal(state, id, Map()).get('type')

/**
 * Modal data getter
 * @param {Object} state
 * @param {Object} ownProps
 * @param {string|number} ownProps.id
 * @return {*}
 */
const getModalData = (state, { id }) => getModal(state, id, Map()).get('data')

/**
 * Modal legacy getter
 * @param {Object} state
 * @param {Object} ownProps
 * @param {string|number} ownProps.id
 * @return {boolean}
 */
const getModalLegacy = (state, { id }) => getModal(state, id, Map()).get('legacy')

/**
 * Modal scope getter
 * @param {Object} state
 * @param {Object} ownProps
 * @param {string|number} ownProps.id
 * @return {string}
 */
const getModalScope = (state, { id }) => getModal(state, id, Map()).get('scope')

/**
 * Find old modal content
 * @param {Object} state
 * @return {undefined|ReactNode}
 */
const getModalComponent = state => getData(state).find(data =>
  data.get('legacy', false), undefined, Map()
).get('data')

/**
 * Modal selector generator
 * @example Use
 * const modalSelector = modalSelectorGenerator()
 * modalSelector(state, ownProps)
 * @return {function}
 */
export const modalSelectorGenerator = () => createSelector(
  getModalType,
  getModalData,
  getModalLegacy,
  getModalScope,
  (type, data, legacy, scope) => Map({ type, data, legacy, scope })
)

export const modalsSelector = createSelector(
  getModalComponent,
  modal => ({ modal })
)

export const isFirstModal = createSelector(
  getData,
  modalsData => ({ firstModal: modalsData.size === 1 })
)
