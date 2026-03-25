import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'lib-widget-columns'

const bem = createBem(BLOCK_NAME)

/**
 * Widget Columns
 *
 * @example
 * <WidgetColumns
 *  columns={[
 *     {
 *       id: 'leaders-1',
 *       content: (
 *         <Leaders
 *           values={leaders1}
 *         />
 *       ),
 *     },
 *     {
 *       id: 'leaders-2',
 *       content: (
 *         <Leaders
 *           values={leaders2}
 *         />
 *       ),
 *     },
 *  ]}
 * />
 */
export default class WidgetColumns extends Component {
  static propTypes = {
    className: PropTypes.string,
    columns: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string,
        content: PropTypes.node,
      })
    ),
  }

  static defaultProps = {
    className: undefined,
    columns: [],
  }

  /**
   * Renders component
   * @returns {ReactElement}
   */
  render() {
    const {
      columns,
      className,
    } = this.props

    const classes = composeClassName(
      bem(),
      className,
    )

    return (
      <div className={classes}>
        {columns.map((column = {}) => (
          <div
            key={column.id}
            className={bem('column', column.id)}
          >
            {column.content}
          </div>
        ))}
      </div>
    )
  }
}
