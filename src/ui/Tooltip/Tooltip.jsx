import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import RcTooltip from 'rc-tooltip'

import { composeClassName } from '@leveris/library-utils/components'
import { TOOLTIP_PLACEMENT } from './constants'

const BLOCK_NAME = 'tooltip'

/**
 * Tooltip component
 * @example
 * <Tooltip
 *  tooltipContent={'Foo'}
 *  placement={Tooltip.TOOLTIP_PLACEMENT.TOP}
 *  className={'Blah'}
 *  align={{offset: [0, -9]}}
 *  childrenClassName={'Bar'}
 * >
 *  <Icon ... />
 * </Tooltip>
 */
export class Tooltip extends PureComponent {

  static TOOLTIP_PLACEMENT = TOOLTIP_PLACEMENT

  static propTypes = {
    tooltipContent: PropTypes.node,
    placement: PropTypes.string,
    className: PropTypes.string,
    align: PropTypes.object,
    childrenClassName: PropTypes.string,
    overlayTooltipClassName: PropTypes.string,
  }

  static defaultProps = {
    tooltipContent: '',
    placement: TOOLTIP_PLACEMENT.BOTTOM,
    className: '',
    align: {},
    childrenClassName: '',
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
      childrenClassName,
      placement,
      align,
      overlayTooltipClassName,
      ...props
    } = this.props

    const classes = composeClassName(
      BLOCK_NAME,
      className,
    )

    const overlayBaseClassName = `${BLOCK_NAME}__overlay`
    const overlayClassName = composeClassName(
      overlayBaseClassName,
      overlayTooltipClassName,
      `${overlayBaseClassName}_${placement}`
    )
    const contentClassName = composeClassName(
      `${BLOCK_NAME}__content`,
      childrenClassName
    )

    return (
      <div className={classes}>
        <RcTooltip
          placement={placement}
          overlay={tooltipContent}
          destroyTooltipOnHide
          mouseEnterDelay={.1}
          mouseLeaveDelay={.3}
          overlayClassName={overlayClassName}
          align={align}
          {...props}
        >
          <div className={contentClassName}>
            {children}
          </div>
        </RcTooltip>
      </div>
    )
  }
}

export default Tooltip
