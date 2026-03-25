import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import Tooltip from '@leveris/library-tooltip'
import { composeClassName } from '@leveris/library-utils/components'

import messages from './messages'

const baseClassName = 'tooltip-note'

/**
 * Tooltip note component
 *
 * @description Default is white colored question mark with dark background
 * @example
 * <TooltipNote
 *  tooltipContent={'Foo'}
 *  placement={TooltipNote.TOOLTIP_PLACEMENT.TOP}
 *  tooltipContentClassName={'Blah'}
 *  align={{offset: [0, -9]}}
 * />
 * @example
 * <TooltipNote
 *  tooltipContent={'Foo'}
 *  placement={TooltipNote.TOOLTIP_PLACEMENT.TOP}
 *  tooltipContentClassName={'Blah'}
 *  align={{offset: [0, -9]}}
 * >
 *  {'!'}
 * </TooltipNote>
 */
export class TooltipNote extends Component {

  static TOOLTIP_PLACEMENT = Tooltip.TOOLTIP_PLACEMENT

  static propTypes = {
    tooltipContent: PropTypes.node.isRequired,
    placement: PropTypes.string,
    tooltipContentClassName: PropTypes.string,
    align: PropTypes.object,
    overlayTooltipClassName: PropTypes.string,
  }

  static defaultProps = {
    children: <FormattedMessage {...messages.questionMark} />,
    placement: Tooltip.TOOLTIP_PLACEMENT.BOTTOM,
    tooltipContentClassName: '',
    align: {},
    overlayTooltipClassName: '',
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      children,
      tooltipContent,
      className,
      tooltipContentClassName,
      placement,
      align,
      overlayTooltipClassName,
    } = this.props

    const classes = composeClassName(
      baseClassName,
      className,
    )

    const contentClassName = composeClassName(
      `${baseClassName}__content`,
      tooltipContentClassName
    )

    return (
      <Tooltip
        className={classes}
        placement={placement}
        tooltipContent={tooltipContent}
        align={align}
        childrenClassName={contentClassName}
        overlayTooltipClassName={overlayTooltipClassName}
      >
        {children}
      </Tooltip>
    )
  }
}

export default TooltipNote
