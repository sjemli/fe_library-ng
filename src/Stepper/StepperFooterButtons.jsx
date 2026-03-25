import React, { Component } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import ModalFooterButtons from '@leveris/library-ui-modal-footer-buttons'
import { isDefined, isUndefined, isFunction } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import commonMessages from '@leveris/library-common/messages/common'

/**
 * Stepper footer buttons component
 */
export default class StepperFooterButtons extends Component {
  static propTypes = {
    stepper: PropTypes.shape({
      name: PropTypes.string.isRequired,
      currentStepIndex: PropTypes.number.isRequired,
      setActiveStep: PropTypes.func.isRequired,
    }),
    hidePreviousStepButton: PropTypes.bool,
    nextStepButtonText: PropTypes.node,
    previousStepButtonText: PropTypes.node,
    onPreviousStepClick: PropTypes.func,
    onNextStepClick: PropTypes.func,
    disableNextStepButton: PropTypes.bool,
  }

  static defaultProps = {
    stepper: {},
    nextStepButtonText: <FormattedMessage {...commonMessages.nextStep} />,
    previousStepButtonText: <FormattedMessage {...commonMessages.cancel} />,
    hidePreviousStepButton: undefined,
    onPreviousStepClick: undefined,
    onNextStepClick: undefined,
    disableNextStepButton: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handlePreviousStepClick = bindFunction(this.handlePreviousStepClick, this)
  }

  /**
   * Handle click on previous step button
   */
  handlePreviousStepClick() {
    const {
      stepper: {
        name,
        currentStepIndex = 0,
        setActiveStep,
      },
      onPreviousStepClick,
    } = this.props

    const prevStepIndex = currentStepIndex - 1

    if (isFunction(setActiveStep)
      && isFunction(onPreviousStepClick) === false
      && prevStepIndex >= 0
    ) {
      setActiveStep(name, prevStepIndex)
    }

    if (isFunction(onPreviousStepClick)) {
      onPreviousStepClick()
    }
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      stepper: {
        currentStepIndex,
      },
      hidePreviousStepButton,
      nextStepButtonText,
      previousStepButtonText,
      onNextStepClick,
      disableNextStepButton,
      ...props
    } = this.props
    let confirmButtonOnTheRight = false
    let hidePrevButton = hidePreviousStepButton
    let previousStepText = previousStepButtonText

    if (isDefined(currentStepIndex)) {
      if (isUndefined(hidePrevButton)) {
        hidePrevButton = currentStepIndex === 0
      }
      confirmButtonOnTheRight = true
      previousStepText = <FormattedMessage {...commonMessages.previousStep} />
    }

    return (
      <ModalFooterButtons
        confirmButtonOnTheRight={confirmButtonOnTheRight}
        hideCancelButton={hidePrevButton}
        confirmButtonProps={{
          submittingText: (<FormattedMessage {...commonMessages.saving} />),
          type: 'submit',
          enableOnFormDirty: false,
          disabled: disableNextStepButton,
        }}
        confirmText={nextStepButtonText}
        cancelText={previousStepText}
        cancelClick={this.handlePreviousStepClick}
        confirmClick={onNextStepClick}
        {...props}
      />
    )
  }
}
