import React from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import { COLORS } from './constants'

const BLOCK_NAME = 'lib-card'
const bem = createBem(BLOCK_NAME)

/**
 * Card component
 * @param {Object} props
 * @param {Array} props.modifiers
 * @example
 * <Card>
 *   <CardBox>
 *     <CardHeader title="Card title" />
 *     <CardBody>Body</CardBody>
 *     <CardFooter><Button ... /></CardFooter>
 *   </CardBox>
 * </Card>
 * @return {ReactElement}
 */
const Card = ({ className, children, modifiers }) => {

  const cardClassNames = composeClassName(
    bem(),
    className,
    composeModifiersClassName(BLOCK_NAME, modifiers)
  )

  return (
    <div className={cardClassNames}>
      <div className={bem('content')}>
        {children}
      </div>
    </div>
  )
}

Card.propTypes = {
  className: PropTypes.string,
  modifiers: PropTypes.array,
}

Card.defaultProps = {
  className: undefined,
  modifiers: [],
}

Card.WIDTH_MODIFIER = {
  1: 'width-1',
  2: 'width-2',
  3: 'width-3',
  4: 'width-4',
  5: 'width-5',
  FULL: 'width-full', // default
}
Card.COLOR_MODIFIER = COLORS
Card.MODIFIER = {
  NO_ANIMATION: 'no-animation',
}

export default Card
