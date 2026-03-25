import React, { Component } from 'react'
import { PropTypes } from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { isDefined } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'

import { STATUS } from './constants'

const getClasses = createBem('lib-progress-stepper')

/**
 * ProgressStepper component
 */
export default class ProgressStepper extends Component {

  static STATUS = STATUS

  static propTypes = {
    currentStepIndex: PropTypes.number.isRequired,
    steps: PropTypes.arrayOf(
      PropTypes.shape({
        onClick: PropTypes.func,
        name: PropTypes.string,
        title: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
        description: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
        className: PropTypes.string,
        iconClassName: PropTypes.string,
        tileClassName: PropTypes.string,
        descriptionClassName: PropTypes.string,
      })
    ),
  }

  static defaultProps = {
    currentStepIndex: 0,
    steps: [],
  }

  /**
   * Gets current status for given step
   * @param {Number} stepIndex
   * @returns {String}
   */
  getStepStatus(stepIndex) {
    const {
      currentStepIndex,
    } = this.props

    if (currentStepIndex === stepIndex) {
      return STATUS.PENDING
    }

    if (currentStepIndex < stepIndex) {
      return STATUS.UNCOMPLETE
    }

    return STATUS.COMPLETE
  }

  /**
   * Render steps
   * @returns {ReactElement}
   */
  renderSteps() {
    const {
      steps,
    } = this.props

    return steps.map((step, idx) => {
      const {
        name,
        className,
        iconClassName,
        title,
        titleClassName,
        description,
        descriptionClassName,
      } = step

      const stepStatus = this.getStepStatus(idx)

      const stepClassName = composeClassName(
        getClasses('step', [
          isDefined(step.onClick) && 'clickable',
        ]),
        className
      )

      const iconClasses = composeClassName(
        getClasses('step-icon', [stepStatus]),
        iconClassName
      )

      const titleClasses = composeClassName(
        getClasses('step-label'),
        titleClassName
      )

      const descriptionClasses = composeClassName(
        getClasses('step-sublabel'),
        descriptionClassName,
      )
      return (
        <div
          key={`progress-stepper-step-${name}`}
          className={stepClassName}
          onClick={step.onClick}
        >
          <div className={iconClasses}>
            {stepStatus !== STATUS.COMPLETE && idx + 1}
          </div>
          <div className={titleClasses} >
            {title}
          </div>
          <div className={descriptionClasses} >
            {description}
          </div>
        </div>
      )
    })
  }

  /**
   * Component render method
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      steps,
    } = this.props

    if (steps && steps.length === 0) {
      return false
    }

    const stepperClass = composeClassName(
      getClasses(),
      className,
    )

    return (
      <div className={stepperClass} >
        {this.renderSteps()}
      </div>
    )
  }
}
