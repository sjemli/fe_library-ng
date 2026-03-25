import React from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'

/**
 * Navigation component
 *
 * @param {Obejct} props
 * @param {ReactNode} props.children
 * @param {string} props.className
 * @return {ReactElement}
 */
export const Navigation = ({ children, className }) => {
  const classes = composeClassName(
    'navigation',
    className
  )

  return (
    <div className={classes}>
      {children}
    </div>
  )
}

Navigation.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
}

Navigation.defaultProps = {
  className: '',
}

export default Navigation
