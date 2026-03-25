import React from 'react'
import PropTypes from 'prop-types'

import Tooltip from '@leveris/library-tooltip'
import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'lib-card-header'
const bem = createBem(BLOCK_NAME)

/**
 * Card header section
 * @param {Object} props
 * @param {ReactNode} props.title
 * @param {ReactNode} props.children
 * @return {ReactElement}
 */
const CardHeader = ({ children, title }) => {
  // if there is nothing to render do not create header wrapper
  if (!(title || children)) {
    return false
  }

  return (
    <div className={bem()}>
      {title && (
        <Tooltip
          placement="bottomLeft"
          tooltipContent={<span>{title}</span>}
          mouseEnterDelay={1.5}
          className={bem('title-tooltip')}
        >
          <h3 className={bem('title')}>
            {title}
          </h3>
        </Tooltip>
      )}
      {children && <div className={bem('content')}>
        {children}
      </div>}
    </div>
  )
}

CardHeader.propTypes = {
  title: PropTypes.node,
}
CardHeader.defaultProps = {
  title: undefined,
}

export default CardHeader
