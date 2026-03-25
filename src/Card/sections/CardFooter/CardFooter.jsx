import React from 'react'
// import PropTypes from 'prop-types'

const BLOCK_NAME = 'lib-card-footer'

/**
 * Card footer section
 * @param {Object} props
 * @param {ReactNode} props.children
 * @return {ReactElement}
 */
const CardFooter = ({ children }) => {
  // if there is nothing to render do not create footer wrapper
  if (!children) {
    return false
  }

  return (
    <div className={BLOCK_NAME}>
      {children}
    </div>
  )
}

CardFooter.propTypes = {

}

export default CardFooter
