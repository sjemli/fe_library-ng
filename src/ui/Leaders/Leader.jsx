import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'

/**
 * Label-value with leading dots
 */
export class Leader extends Component {

  static propTypes = {
    label: PropTypes.node,
    value: PropTypes.node,
    labelClassName: PropTypes.string,
    valueClassName: PropTypes.string,
    dotsClassName: PropTypes.string,
  }

  static defaultProps = {
    label: '',
    value: '',
    labelClassName: '',
    valueClassName: '',
    dotsClassName: '',
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      label,
      value,
      className,
      labelClassName,
      valueClassName,
      dotsClassName,
    } = this.props

    const classes = composeClassName(
      'leader',
      className
    )

    const labelClasses = composeClassName(
      'leader-label',
      labelClassName
    )

    const valueClasses = composeClassName(
      'leader-value',
      valueClassName
    )

    const dotsClasses = composeClassName(
      'leader-dots',
      dotsClassName
    )

    return (
      <div className={classes}>
        <span className={labelClasses}>
          {label}
        </span>

        <span className={dotsClasses} />

        <span className={valueClasses}>
          {value}
        </span>
      </div>
    )
  }

}

export default Leader
