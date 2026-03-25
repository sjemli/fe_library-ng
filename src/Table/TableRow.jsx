import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { filterDOMNodeProps } from '@leveris/library-utils/props'

/**
 * Table row component
 */
export class TableRow extends Component {

  static propTypes = {
    className: PropTypes.string,
    blockName: PropTypes.string,
    changable: PropTypes.bool,
    onClick: PropTypes.func,
    children: PropTypes.node,
    showExpandedToggle: PropTypes.bool,
  }

  static defaultProps = {
    blockName: 'table',
    changable: true,
    className: undefined,
    onClick: undefined,
    children: false,
    showExpandedToggle: false,
  }

  /**
   * Should component update
   * @param {Object} nextProps
   * @return {boolean}
   */
  shouldComponentUpdate(nextProps) {
    return nextProps.changable
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      blockName,
      onClick,
      children,
      showExpandedToggle,
      ...props
    } = this.props

    // row is not clickable if there is a toggle button
    const classes = composeClassName(
      `${blockName}__tr`,
      onClick && !showExpandedToggle && `${blockName}__tr_clickable`,
      className
    )

    return (
      <tr
        {...filterDOMNodeProps(props)}
        className={classes}
        onClick={onClick}
      >
        {children}
      </tr>
    )
  }
}

export default TableRow
