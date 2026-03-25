import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import Confirm from '@leveris/library-confirm'
import Input from '@leveris/library-input'
import FormattedMessage from '@leveris/library-formatted-message'
import {
  hideModal,
  showModal,
  modalPropType,
  getModal,
} from '@leveris/library-modal'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import {
  composeClassNames,
} from '@leveris/library-utils/inputUtils'
import { isDefined, isFunction } from '@leveris/library-utils/common'

import messages from './messages'

const bem = createBem('lib-modal-input')

/**
 * Modal input component
 * Container for picker inputs
 * Displaying input and clicking on this input opens popup window
 * @example
 * <ModalInput
 *   renderInputValue={this.renderInputValue} // optional function for displaying value
 *   formProps={formProps}
 *   onSubmit={this.handleSubmit}
 * >
 *   ... // modal content
 * </ModalInput>
 */
export class ModalInput extends Component {

  static propTypes = {
    validationClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    modalClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    modifiers: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    header: PropTypes.node,
    subheader: PropTypes.node,
    renderInputValue: PropTypes.func,
    value: PropTypes.string,
    disabled: PropTypes.bool,
    formProps: PropTypes.object,
    inputModal: modalPropType,
    showModal: PropTypes.func.isRequired,
    hideModal: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    onClose: PropTypes.func,
    size: PropTypes.string,
    headerTextSize: PropTypes.string,
    confirmText: PropTypes.node,
    subheaderClassName: PropTypes.string,
    headerClassName: PropTypes.string,
  }

  static defaultProps = {
    validationClassName: undefined,
    groupClassName: undefined,
    inputClassName: undefined,
    labelClassName: undefined,
    modalClassName: undefined,
    secondaryLabelClassName: undefined,
    modifiers: WIDTH_MODIFIER.M,
    label: undefined,
    secondaryLabel: undefined,
    header: undefined,
    subheader: undefined,
    renderInputValue: undefined,
    value: undefined,
    disabled: false,
    formProps: {},
    inputModal: undefined,
    onClose: undefined,
    size: Confirm.SIZES.BIG,
    headerTextSize: undefined,
    confirmText: <FormattedMessage {...messages.confirmSelectionButton} />,
    subheaderClassName: undefined,
    headerClassName: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleOpenModal = bindFunction(this.handleOpenModal, this)
    this.handleCloseModal = bindFunction(this.handleCloseModal, this)
  }

  /**
   * Handle open modal
   */
  handleOpenModal() {
    const {
      showModal,
      formProps: {
        inputName,
      },
    } = this.props

    const modalId = `MI_MODAL_${inputName}`
    showModal(modalId)
  }

  /**
   * Handle close modal
   */
  handleCloseModal() {
    const {
      hideModal,
      formProps: {
        inputName,
      },
      onClose,
    } = this.props

    if (isFunction(onClose)) {
      onClose()
    }

    const modalId = `MI_MODAL_${inputName}`
    hideModal(modalId)
  }

  /**
   * Render modal
   * @param {String} modalId
   * @return {ReactElement}
   */
  renderModal(modalId) {
    const {
      header,
      label,
      subheader,
      children,
      onSubmit,
      modalClassName,
      size,
      headerTextSize,
      confirmText,
      subheaderClassName,
      headerClassName,
    } = this.props

    const modalClasses = composeClassName(
      bem('modal'),
      modalClassName,
    )

    return (
      <Confirm
        id={modalId}
        size={size}
        sectionHeader
        headerText={header || label}
        headerTextSize={headerTextSize}
        subheaderText={subheader}
        className={modalClasses}
        subheaderClassName={subheaderClassName}
        headerClassName={headerClassName}
        footerButtonsProps={{
          className: bem('footer-buttons'),
          confirmButtonProps: {
            className: bem('button', 'submit'),
            type: 'submit',
            disabled: false,
          },
          cancelButtonProps: {
            className: bem('button', 'close'),
          },
          cancelClick: this.handleCloseModal,
          confirmClick: onSubmit,
          confirmText,
        }}
        cancelClick={this.handleCloseModal}
      >
        {children}
      </Confirm>
    )
  }

  /**
   * Render component
   *
   * @return {ReactNode}
   */
  render() {
    const {
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      validationClassName,
      label,
      secondaryLabel,
      formProps = {},
      modifiers,
      inputModal,
      renderInputValue,
      disabled,
      value,
    } = this.props

    const classNamesProps = {
      formProps,
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      modifiers,
    }

    const {
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, bem())

    const inputClasses = composeClassName(
      inputFullClassName,
      disabled && bem('input', 'disabled'),
    )

    const {
      value: formValue,
      inputName,
    } = formProps

    const fieldValue = isDefined(value) ? value : formValue
    const modalId = `MI_MODAL_${inputName}`

    const updatedFormPros = {
      ...formProps,
      value: isFunction(renderInputValue) && renderInputValue(fieldValue) || fieldValue,
    }

    return (
      <Fragment>
        {inputModal && !disabled && this.renderModal(modalId)}
        <Input
          baseClassName={bem()}
          label={label}
          labelClassName={labelFullClassName}
          secondaryLabel={secondaryLabel}
          secondaryLabelClassName={secondaryLabelFullClassName}
          groupClassName={groupFullClassName}
          validationClassName={validationClassName}
          onClick={this.handleOpenModal}
          className={inputClasses}
          readOnly
          formProps={updatedFormPros}
        />
      </Fragment>
    )
  }
}

/**
 * Map state to props
 * @param {Object} state
 * @param {Object} ownProps
 * @return {Object}
 */
const mapStateToProps = (state, ownProps) => {

  const {
    formProps: {
      inputName,
    } = {},
  } = ownProps

  const modalId = `MI_MODAL_${inputName}`

  return {
    inputModal: getModal(state, modalId),
  }
}

const mapDispatchToProps = {
  showModal,
  hideModal,
}

export default connect(mapStateToProps, mapDispatchToProps)(ModalInput)
