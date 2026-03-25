import React, { memo, useCallback } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

const bem = createBem('lib-select-select-label')

/**
 * Select label component
 * @param {Object} props
 * @return {ReactElement}
 */
const SelectLabel = ({
  id,
  groupFullClassName,
  labelFullClassName,
  secondaryLabelFullClassName,
  label,
  secondaryLabel,
  children,
  requirement,
  onClick,
}) => {
  const groupClasses = composeClassName(groupFullClassName, bem())

  /**
   * Handle click on select label
   */
  const handleClick = useCallback(event => {
    event.preventDefault()
    onClick()
  }, [onClick])

  return (
    <div className={groupClasses}>
      {(label || secondaryLabel) && (
        <div className={bem('label-container')}>
          {label && (
            <label
              className={labelFullClassName}
              htmlFor={id}
              onClick={handleClick}
            >
              <span className={bem('requirement')}>
                {requirement}
              </span>
              {label}
            </label>
          )}
          {secondaryLabel && (
            <label className={secondaryLabelFullClassName}>
              {secondaryLabel}
            </label>
          )}
        </div>
      )}
      {children}
    </div>
  )
}

SelectLabel.propTypes = {
  children: PropTypes.node.isRequired,
  groupFullClassName: PropTypes.string,
  id: PropTypes.string,
  label: PropTypes.node,
  labelFullClassName: PropTypes.string,
  requirement: PropTypes.string,
  secondaryLabel: PropTypes.node,
  secondaryLabelFullClassName: PropTypes.string,
  onClick: PropTypes.func,
}

SelectLabel.defaultProps = {
  id: undefined,
  groupFullClassName: undefined,
  labelFullClassName: undefined,
  secondaryLabelFullClassName: undefined,
  label: undefined,
  secondaryLabel: undefined,
  requirement: undefined,
  onClick: () => {},
}

export default memo(SelectLabel)
