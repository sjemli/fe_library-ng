import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import { filterDOMNodeProps } from '@leveris/library-utils/props'

import {
  ICONS,
  SIZES,
  MODIFIERS,
} from './constants'

const BLOCK_NAME = 'lib-icon'
const bem = createBem(BLOCK_NAME)
const overlayBem = createBem(`${BLOCK_NAME}-overlay`)

/**
 * Icon component
 */
export class Icon extends PureComponent {

  static ICONS = ICONS

  static SIZES = SIZES

  static MODIFIERS = MODIFIERS

  static propTypes = {
    icon: PropTypes.string.isRequired,
    size: PropTypes.string,
    tagName: PropTypes.string,
    noHover: PropTypes.bool,
    failed: PropTypes.bool,
    notVerified: PropTypes.bool,
    unableVerify: PropTypes.bool,
    verified: PropTypes.bool,
    disabled: PropTypes.bool,
    modifiers: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.string),
      PropTypes.string,
    ]),
    onClick: PropTypes.func,
    useMask: PropTypes.bool,
  }

  static defaultProps = {
    size: SIZES.S,
    tagName: 'i',
    noHover: false,
    disabled: false,
    failed: false,
    unableVerify: false,
    notVerified: false,
    verified: false,
    modifiers: undefined,
    onClick: undefined,
    useMask: false,
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      icon,
      size,
      tagName: Tag,
      noHover,
      failed,
      notVerified,
      unableVerify,
      verified,
      modifiers,
      disabled,
      onClick,
      useMask,
      ...props
    } = this.props

    const mods = typeof modifiers === 'string'
      ? [modifiers]
      : modifiers || []

    const classes = composeClassName(
      bem(null, [
        !useMask && icon,
        size,
        noHover || 'hover',
        props.onClick && 'clickable',
        disabled && 'disabled',
        ...mods,
      ]),
      useMask && bem('mask', icon),
      className,
    )

    const overlayClasses = overlayBem(null, [
      failed && 'failed',
      notVerified && 'not-verified',
      unableVerify && 'unable-verify',
      verified && 'verified',
    ])

    return (
      <Tag
        className={classes}
        onClick={disabled
          ? undefined
          : onClick
        }
        disabled={disabled}
        {...filterDOMNodeProps(props)}
      >
        {(failed || notVerified || verified || unableVerify) &&
          <i className={overlayClasses} />
        }
      </Tag>
    )
  }
}

export default Icon
