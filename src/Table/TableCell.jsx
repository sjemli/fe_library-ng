import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'
import { objectValues } from '@leveris/library-utils/object'
import { filterThProps, filterTdProps } from '@leveris/library-utils/props'

import {
  SECTION_TYPE,
  ALIGN_TYPE,
  COLUMN_WIDTH,
} from './constants'

const filterFunc = {
  th: filterThProps,
  td: filterTdProps,
}

/**
 * Component represet table cell
 */
export class TableCell extends Component {
  static propTypes = {
    align: PropTypes.oneOf(objectValues(ALIGN_TYPE)),
    width: PropTypes.oneOf(objectValues(COLUMN_WIDTH)),
    blockName: PropTypes.string,
    className: PropTypes.string,
    headerClassName: PropTypes.string,
    contentClassName: PropTypes.string,
    sectionType: PropTypes.oneOf(objectValues(SECTION_TYPE)),
    header: PropTypes.node,
    children: PropTypes.node,
    changable: PropTypes.bool,
    responsive: PropTypes.bool,
    expanded: PropTypes.bool,
    modifiers: PropTypes.arrayOf(PropTypes.string),
  }

  static defaultProps = {
    align: ALIGN_TYPE.LEFT,
    blockName: 'table',
    sectionType: SECTION_TYPE.TBODY,
    changable: true,
    responsive: true,
    expanded: false,
    width: undefined,
    className: undefined,
    headerClassName: undefined,
    contentClassName: undefined,
    header: false,
    children: false,
    modifiers: undefined,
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
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      align,
      blockName,
      responsive,
      expanded,
      className,
      headerClassName,
      contentClassName,
      sectionType,
      header,
      width,
      children,
      modifiers,
      ...props
    } = this.props
    let TagName = 'th'
    let content = children

    if (sectionType !== SECTION_TYPE.THEAD) {
      TagName = 'td'

      if (responsive && !expanded) {
        const headerClasses = composeClassName(
          `${blockName}__td_header`,
          headerClassName,
        )
        const contentClasses = composeClassName(
          `${blockName}__td_content`,
          contentClassName,
        )

        content = (
          <Fragment>
            {responsive
              ? (
                <Fragment>
                  <div
                    className={headerClasses}
                    aria-hidden
                  >
                    {header}
                  </div>
                  <div
                    className={contentClasses}
                  >
                    {content}
                  </div>
                </Fragment>
              )
              : content
            }
          </Fragment>
        )
      }
    }

    const baseClassName = `${blockName}__${TagName}`
    const expandedClasses = composeClassName(
      `${baseClassName}_expanded`,
      `${baseClassName}_not-responsive`
    )
    const classes = composeClassName(
      baseClassName,
      className,
      width && `${baseClassName}_${width}`,
      `${baseClassName}_${align}`,
      !responsive && `${baseClassName}_not-responsive`,
      expanded && expandedClasses,
      composeModifiersClassName(baseClassName, modifiers)
    )

    return (
      <TagName
        {...filterFunc[TagName](props)}
        className={classes}
      >
        {content}
      </TagName>
    )
  }
}

export default TableCell
