import React, { Component } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage, { messageShape } from '@leveris/library-formatted-message'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import messages from './messages'

const BLOCK_NAME = 'ldb-login-form-layout'
const bem = createBem(BLOCK_NAME)

/**
 * Login form layout for LDB IB
 * used from ldb_login module
 */
export default class LoginFormLayout extends Component {

  static propTypes = {
    isMobile: PropTypes.bool,
    titleMessage: messageShape,
  }

  static defaultProps = {
    isMobile: undefined,
    titleMessage: messages.title,
  }

  /**
   * Renders Login page
   * @returns {ReactElement}
   */
  render() {
    const {
      children,
      titleMessage,
      className,
    } = this.props

    return (
      <div className={composeClassName(bem(), className)}>
        <div className={bem('container')}>
          <div className={bem('logo')} />

          <div className={bem('box')}>

            <h1 className={bem('title')}>
              <FormattedMessage
                {...titleMessage}
              />
            </h1>

            {children}
          </div>
        </div>
      </div>
    )
  }
}
