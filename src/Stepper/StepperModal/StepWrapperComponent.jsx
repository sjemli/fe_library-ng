import React from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

const bem = createBem('lib-modal-stepper-step-wrapper')

/**
 * Step content wrapper for modal stepper
 * @param {Object} props
 * @param {string} props.className
 * @param {ReactNode} props.children
 * @returns {ReactElement}
 */
const StepWrapperComponent = ({ className, children }) => {
  const wrapperClassName = composeClassName(className, bem())
  return (
    <div className={wrapperClassName}>
      {children}
    </div>
  )
}

StepWrapperComponent.propTypes = {
  className: PropTypes.string,
}
StepWrapperComponent.defaultProps = {
  className: undefined,
}

export default StepWrapperComponent
