import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import Pending from '@leveris/library-pending'

import WithPending from './WithPending'

const BLOCK_NAME = 'lib-with-pending-default'
const bem = createBem(BLOCK_NAME)

/**
 * Add a pending component over the children
 */
export class DefaultWithPending extends Component {

  static propTypes = {
    pending: PropTypes.bool,
  }

  static defaultProps = {
    pending: false,
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      pending,
      ...props
    } = this.props

    var classes = composeClassName(
      BLOCK_NAME,
      className
    )

    return (
      <WithPending
        className={classes}
        pendingElement={<Pending className={bem('pending')} />}
        contentClassName={pending ? bem('content') : undefined}
        pending={pending}
        {...props}
      />
    )
  }

}

export default DefaultWithPending
