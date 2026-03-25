import './Modal.scss'
import Modal from './Modal'
import ModalWrapper from './ModalWrapper'
import {
  showModal,
  hideModal,
  hideModals,
} from './actions'
import {
  useShowModalCallback,
  useHideModalCallback,
} from './hooks'
import reducer, { REDUCER_NAME } from './reducer'
import { getModal, hasAnyModal } from './selectors'
import modalPropType from './modalPropType'
export {
  Modal,
  ModalWrapper,
  reducer,
  REDUCER_NAME,
  showModal,
  hideModal,
  hideModals,
  getModal,
  hasAnyModal,
  modalPropType,
  useShowModalCallback,
  useHideModalCallback,
}

export * from './constants'
export default Modal
