import React, { Component } from 'react'
import PropTypes from 'prop-types'

import Line from '@leveris/library-line'
import { composeClassName } from '@leveris/library-utils/components'

export const SIZE_L = 'SIZE_L'
export const SIZE_M = 'SIZE_M'

const BLOCK_NAME = 'lib-section-header'

/**
 * Section header component
 */
export default class SectionHeader extends Component {
  static SIZE_L = 'SIZE_L'
  static SIZE_M = 'SIZE_M'

  static propTypes = {
    groupClassName: PropTypes.string,
    size: PropTypes.oneOf([SIZE_L, SIZE_M]),
    label: PropTypes.node.isRequired,
  }

  static defaultProps = {
    groupClassName: '',
    size: SIZE_M,
  }

  /**
   * Render header component
   * @param {ReactNode} label
   * @return {ReactElement}
   */
  renderHeaderComponent(label) {
    const { size } = this.props

    switch (size) {
      case SIZE_L:
        return (<h3>{label}</h3>)
      case SIZE_M:
      default:
        return (<h4>{label}</h4>)
    }
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      groupClassName,
      label,
    } = this.props

    const classes = composeClassName(BLOCK_NAME, groupClassName)

    return (
      <div className={classes} >
        {label && this.renderHeaderComponent(label)}
        <Line />
      </div>
    )
  }
}
