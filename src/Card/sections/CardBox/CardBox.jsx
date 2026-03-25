import React from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'

import { COLORS } from '../../constants'

const BLOCK_NAME = 'lib-card-box'
const bem = createBem(BLOCK_NAME)

/**
 * Container for multiple contents inside card component
 * @param {Object} props
 * @param {ReactNode} props.children
 * @param {string} props.className
 * @param {array} props.modifiers
 * @param {Object} ref
 * @return {ReactElement}
 */
const CardBox = React.forwardRef(({ children, className, modifiers }, ref) => {
  const cardBoxClassNames = composeClassName(
    BLOCK_NAME,
    className,
    composeModifiersClassName(BLOCK_NAME, modifiers),
  )

  return (
    <div className={cardBoxClassNames} ref={ref}>
      <div className={bem('content')}>
        {children}
      </div>
    </div>
  )
})

CardBox.displayName = 'CardBox'

CardBox.propTypes = {
  modifiers: PropTypes.array,
}

CardBox.defaultProps = {
  className: undefined,
  modifiers: [],
}

CardBox.MODIFIER = {
  ROW: 'row',
  NO_PADDING: 'no-padding',
  NO_MAX_HEIGHT: 'no-max-height',
}
CardBox.COLOR_MODIFIERS = COLORS

export default CardBox
