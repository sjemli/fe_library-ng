import React from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'

import { stepperStepPropType } from '../propTypes'

import StepperSidebarStep from './StepperSidebarStep'

const bem = createBem('lib-stepper-sidebar')

/**
 * Stepper sidebar with steps list
 * @param {Object} props
 * @param {array} props.steps
 * @param {number} props.currentStepIndex
 * @param {ReactNode} props.header
 * @param {ReactNode} props.subheader
 * @return {ReactElement}
 */
const StepperSidebar = ({ steps, currentStepIndex, header, subheader }) => {

  const stepsLength = steps.length
  return (
    <div className={bem()}>
      <h1 className={bem('header')}>
        {header}
      </h1>
      {subheader && <div className={bem('subheader')}>
        {subheader}
      </div>}
      <ol className={bem('list')}>
        {steps.map((step, index) => {
          const isPrevious = index < currentStepIndex

          return (
            <StepperSidebarStep
              key={step.name}
              step={step}
              isPrevious={isPrevious}
              isCurrent={index === currentStepIndex}
              index={index}
              stepsLength={stepsLength}
            />
          )
        })}
      </ol>
    </div>
  )
}

StepperSidebar.propTypes = {
  steps: PropTypes.arrayOf(stepperStepPropType),
  currentStepIndex: PropTypes.number,
  header: PropTypes.node.isRequired,
  subheader: PropTypes.node,
}
StepperSidebar.defaultProps = {
  steps: [],
  currentStepIndex: 0,
  subheader: undefined,
}

StepperSidebar.LAYOUT_TYPE = 'row'

export default StepperSidebar
