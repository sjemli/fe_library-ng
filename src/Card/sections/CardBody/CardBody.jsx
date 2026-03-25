import React from 'react'

import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'lib-card-body'
const bem = createBem(BLOCK_NAME)

/**
 * Card footer section
 * @param {Object} props
 * @param {ReactNode} props.children
 * @return {ReactElement}
 */
const CardBody = ({ children }) => {
  return (
    <div className={bem()}>
      <div className={bem('content')}>
        {children}
      </div>
    </div>
  )
}

export default CardBody
