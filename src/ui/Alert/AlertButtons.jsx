import React from 'react'
import PropTypes from 'prop-types'

import FooterButtons from '@leveris/library-footer-buttons'

import { composeClassName } from '@leveris/library-utils/components'

const BLOCK_NAME = 'lib-alert-buttons'

/**
 * Alert buttons component
 * @return {ReactElement}
 */
export const AlertButtons = ({ className, confirmButtonProps, cancelButtonProps, ...props }) => {

  const classes = composeClassName(
    BLOCK_NAME,
    className,
  )

  return (
    <FooterButtons
      className={classes}
      confirmButtonProps={{
        disabled: false,
        ...confirmButtonProps,
      }}
      cancelButtonProps={{
        disabled: false,
        ...cancelButtonProps,
      }}
      {...props}
    />
  )
}

AlertButtons.propTypes = {
  className: PropTypes.string,
  confirmButtonProps: PropTypes.object,
  cancelButtonProps: PropTypes.object,
}

AlertButtons.defaultProps = {
  className: undefined,
  confirmButtonProps: {},
  cancelButtonProps: {},
}

export default AlertButtons
