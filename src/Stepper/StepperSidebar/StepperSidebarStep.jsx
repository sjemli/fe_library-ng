import React from 'react'
import PropTypes from 'prop-types'

import Anchor from '@leveris/library-anchor'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import { stepperStepPropType } from '../propTypes'

const BLOCK_NAME = 'lib-stepper-sidebar-step'
const bem = createBem(BLOCK_NAME)

/**
 * Step in stepper sidebar
 * @param {Object} props
 * @param {Object} props.step
 * @param {boolean} props.isPrevious
 * @param {number} props.index
 * @param {number} props.stepsLength
 * @param {boolean} props.isCurrent
 * @return {ReactElement}
 */
const StepperSidebarStep = ({ step, isPrevious, index, stepsLength, isCurrent }) => {
  const {
    title,
    className,
    onClick,
    description,
  } = step

  const isLast = stepsLength === index + 1
  const isFirst = index === 0
  const isNext = !(isPrevious || isCurrent || isFirst)

  const modifiers = [
    isFirst && 'first',
    isCurrent && 'active',
    isPrevious && 'previous',
    isNext && 'next',
    isLast && 'last',
  ]

  const stepClassName = composeClassName(
    bem('step', modifiers),
    className,
  )

  return (
    <li className={stepClassName}>
      <Anchor
        onClick={onClick}
        disabled={isPrevious === false}
        className={bem('link', modifiers)}
      >
        { title }
      </Anchor>
      {description && <div className={bem('description')}>{description}</div>}
    </li>
  )
}

StepperSidebarStep.propTypes = {
  step: stepperStepPropType.isRequired,
  isPrevious: PropTypes.bool,
  isCurrent: PropTypes.bool,
  index: PropTypes.number.isRequired,
  stepsLength: PropTypes.number.isRequired,
}

StepperSidebarStep.defaultProps = {
  isPrevious: false,
  isCurrent: false,
}

export default StepperSidebarStep
