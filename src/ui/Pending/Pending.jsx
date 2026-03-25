import React, { PureComponent } from 'react'
import { composeClassName } from '@leveris/library-utils/components'

/**
 * Component class
 */
export default class Pending extends PureComponent {

  /**
   * Render component
   *
   * @return {ReactNode}
   */
  render() {
    const {
      className,
    } = this.props

    const groupClassName = composeClassName('bounce-pending', className)

    return (
      <div className={groupClassName}>
        <div className="bounce-pending__bounce bounce-pending__bounce-first" />
        <div className="bounce-pending__bounce bounce-pending__bounce-second" />
        <div className="bounce-pending__bounce bounce-pending__bounce-third" />
      </div>
    )
  }
}
