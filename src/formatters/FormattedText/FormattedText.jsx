import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
} from '@leveris/library-utils/components'
import {
  createBem,
} from '@leveris/library-utils/bem'

import {
  SIZE_MODIFIERS,
  MODIFIERS,
} from './constants'

const BLOCK_NAME = 'lib-formatted-text'
const bem = createBem(BLOCK_NAME)

/**
 * Formatted Text
 */
export default class FormattedText extends Component {

  static SIZE_MODIFIERS = SIZE_MODIFIERS
  static MODIFIERS = MODIFIERS

  static propTypes = {
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
  }

  static defaultProps = {
    modifiers: '',
  }

  /**
   * Renders component
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      modifiers,
    } = this.props

    const bemClasses = bem(
      null,
      modifiers,
    )

    const classes = composeClassName(
      bemClasses,
      className,
    )

    return (
      <div className={classes}>
        {this.props.children}
      </div>
    )
  }
}
