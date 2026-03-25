import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'with-pending'
const bem = createBem(BLOCK_NAME)

/**
 * Add a pending component over the children
 */
export class WithPending extends Component {

  static propTypes = {
    pending: PropTypes.bool,
    pendingElement: PropTypes.node,
    className: PropTypes.string,
    contentClassName: PropTypes.string,
  }

  static defaultProps = {
    pending: false,
    pendingElement: '',
    className: undefined,
    contentClassName: undefined,
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      pending,
      pendingElement,
      className,
      children,
      contentClassName,
    } = this.props

    const classes = composeClassName(
      bem(),
      className,
    )

    const contentClasses = composeClassName(
      bem('content'),
      contentClassName,
    )

    return (
      <div className={classes}>
        {pending &&
          pendingElement
        }
        <div className={contentClasses}>
          {children}
        </div>
      </div>
    )
  }

}

export default WithPending
