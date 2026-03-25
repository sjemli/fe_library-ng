import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

const BLOCK_NAME = 'ldb-lib-modal-box'
const bem = createBem(BLOCK_NAME)

const SIZES = {
  S: 'small',
  M: 'medium',
  L: 'large',
  XL: 'xlarge',
}

/**
 * Modal Box Content
 */
export default class ModalBox extends Component {
  static SIZES = SIZES

  static propTypes = {
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    headingClassName: PropTypes.string,
    className: PropTypes.string,
    title: PropTypes.node,
  }

  static MODIFIERS = {
    NO_PADDING: 'no-padding',
  }

  static defaultProps = {
    modifiers: [],
    headingClassName: '',
    className: '',
    title: undefined,
  }

  /**
   * renders modal box
   * @returns {ReactElement}
   */
  render() {
    const {
      modifiers,
      className,
      headingClassName,
      title,
    } = this.props

    const classes = composeClassName(
      bem(null, modifiers),
      className,
    )
    const headingClasses = composeClassName(
      bem('heading'),
      headingClassName,
    )

    return (
      <div className={classes}>
        {title && (
          <h3 className={headingClasses}>
            {title}
          </h3>
        )}
        {this.props.children}
      </div>
    )
  }
}
