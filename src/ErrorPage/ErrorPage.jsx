import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { push } from 'connected-react-router'
import { FormattedMessage } from 'react-intl'

import Anchor from '@leveris/library-anchor'
import { decorate, isFunction, prefixedRelativeUrl } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { injectRouter } from '@leveris/platform-router'
import { bindFunction } from '@leveris/library-utils/errors'

import messages from './messages'

const BLOCK_NAME = 'ldb-lib-error-page'
const bem = createBem(BLOCK_NAME)

/**
 * Error page
 *
 * Notes:
 * - Anchor with explicit push is used as the Error page is outside Router so Link doesn't work
 */
export class ErrorPage extends Component {
  static propTypes = {
    push: PropTypes.func.isRequired,
    onLeave: PropTypes.func,
    title: PropTypes.node,
    description: PropTypes.node,
    additional: PropTypes.node,
    linkText: PropTypes.node,
    currentLocation: PropTypes.string.isRequired,
    previousLocation: PropTypes.string.isRequired,
  }

  static defaultProps = {
    onLeave: undefined,
    title: <FormattedMessage {...messages.title} />,
    description: <FormattedMessage {...messages.description} />,
    additional: undefined,
    linkText: <FormattedMessage {...messages.goToHome} />,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleLinkClick = bindFunction(this.handleLinkClick, this)
  }

  /**
   * Handle location change
   *
   */
  componentDidUpdate() {
    const {
      currentLocation,
      previousLocation,
      onLeave,
    } = this.props

    if (currentLocation !== previousLocation) {
      onLeave()
    }
  }

  /**
   * Handle user clicking on link
   */
  handleLinkClick() {
    const {
      push,
      onLeave,
    } = this.props

    push(prefixedRelativeUrl())
    if (isFunction(onLeave)) {
      onLeave()
    }
  }

  /**
   * renders error page
   * @returns {ReactElement}
   */
  render() {
    const {
      title,
      description,
      additional,
      linkText,
    } = this.props

    return (
      <div className={bem()}>
        <div className={bem('logo')} />
        <div className={bem('error')}>
          <div className={bem('error-text')}>
            <div className={bem('error-title')}>
              {title}
            </div>
            <h1 className={bem('error-desc')}>
              {description}
            </h1>
            <div className={bem('error-additional')}>
              {additional}
            </div>
            <Anchor
              modifiers={[
                Anchor.MODIFIERS.BUTTON,
                Anchor.MODIFIERS.PRIMARY,
              ]}
              className={bem('error-button')}
              onClick={this.handleLinkClick}
            >
              {linkText}
            </Anchor>
          </div>
        </div>
      </div>
    )
  }
}

export default decorate(
  connect(
    undefined,
    { push },
  ),
  injectRouter
)(ErrorPage)
