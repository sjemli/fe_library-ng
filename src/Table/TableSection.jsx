import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { objectValues } from '@leveris/library-utils/object'

import { SECTION_TYPE } from './constants'
/**
 * Table section component
 */
export class TableSection extends PureComponent {

  static propTypes = {
    className: PropTypes.string,
    sectionName: PropTypes.oneOf(objectValues(SECTION_TYPE)),
    blockName: PropTypes.string,
    children: PropTypes.node,
  };

  static defaultProps = {
    blockName: 'table',
    className: undefined,
    sectionName: SECTION_TYPE.TBODY,
    children: false,
  };

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      sectionName,
      className,
      blockName,
      children,
    } = this.props

    const classes = composeClassName(
      `${blockName}__${sectionName}`,
      className
    )

    switch (sectionName) {
      case SECTION_TYPE.THEAD:
        return (
          <thead className={classes}>
            {children}
          </thead>
        )

      case SECTION_TYPE.TFOOT:
        return (
          <tfoot className={classes}>
            {children}
          </tfoot>
        )
    }

    return (
      <tbody className={classes}>
        {children}
      </tbody>
    )
  }
}

export default TableSection
