import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

const bem = createBem('lib-key-performance-indicator')

/**
 * Key performance indicator component
 * Used for BIG number in widget
 */
class KeyPerformanceIndicator extends PureComponent {

  static propTypes = {
    title: PropTypes.node,
    value: PropTypes.node,
    additionalValue: PropTypes.node,
    className: PropTypes.string,
  }

  static defaultProps = {
    title: false,
    value: false,
    additionalValue: false,
    className: undefined,
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      title,
      value,
      additionalValue,
      className,
    } = this.props

    const groupClassName = composeClassName(bem(), className)

    return (
      <div className={groupClassName}>
        <strong className={bem('title')}>{title}</strong>
        <div className={bem('value')}>{value}</div>
        {additionalValue && <div className={bem('additional-value')}>
          {additionalValue}
        </div>}
      </div>
    )
  }
}

export default KeyPerformanceIndicator
