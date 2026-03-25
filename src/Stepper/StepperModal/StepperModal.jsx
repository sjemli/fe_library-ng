import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { useDispatch } from 'react-redux'

import LoadStatus from '@leveris/library-load-status'
import {
  apiStatePropType,
  API_STATE_NAMES,
} from '@leveris/library-utils/reducer'
import Modal, {
  hideModal,
} from '@leveris/library-modal'

import StepperSidebar from '../StepperSidebar'
import StepWrapperComponent from './StepWrapperComponent'
import Stepper from '../Stepper'

/**
 * Modal with stepper with steps in sidebar
 * @param {Object} props
 * @param {function} props.onCancel
 * @param {string} props.id - modal id and stepper name
 * @param {Object} props.dataState - API state object
 * @return {ReactElement}
 */
const StepperModal = ({ onCancel, id, dataState = {}, ...restProps  }) => {
  const dispatch = useDispatch()

  const handleCancel = useCallback(
    () => {
      dispatch(hideModal(id))
      // eslint-disable-next-line no-unused-expressions
      onCancel?.()
    },
    [onCancel, dispatch, id],
  )
  const {
    [API_STATE_NAMES.LOADED]: loaded = true,
    [API_STATE_NAMES.ERROR]: error,
  } = dataState
  const showLoading = loaded === false || error

  return (
    <Modal
      id={id}
      size={Modal.SIZES.FULL}
      modifiers={[Modal.MODIFIERS.NO_MARGIN, Modal.MODIFIERS.NO_MAX_WIDTH]}
      dismissButton
    >
      {showLoading && (
        <LoadStatus
          loading={!loaded}
          error={error}
        />
      )}
      {!showLoading && (
        <Stepper
          stepsProgressComponent={StepperSidebar}
          onCancel={handleCancel}
          stepWrapperComponent={StepWrapperComponent}
          inModal
          name={id}
          {...restProps}
        />
      )}
    </Modal>
  )
}

StepperModal.propTypes = {
  id: PropTypes.string.isRequired,
  onCancel: PropTypes.func,
  dataState: apiStatePropType,
}

StepperModal.defaultProps = {
  onCancel: undefined,
  dataState: {},
}

export default StepperModal
