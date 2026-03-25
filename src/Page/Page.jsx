import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import {
  AS_API_ERROR_STATUS_GONE,
  AS_API_ERROR_STATUS_BAD_REQUEST,
  AS_API_ERROR_STATUS_NOT_FOUND,
} from '@leveris/platform-api'
import { injectRouter } from '@leveris/platform-router'

import { composeClassName } from '@leveris/library-utils/components'
import { removeAllNotifications } from '@leveris/library-notifications'
import { isDefined } from '@leveris/library-utils/common'
import {
  BUTTON_OPTIONS,
  Button,
} from '@leveris/library-button'

import LoadStatus from '@leveris/library-load-status'
import NotFoundPage from '@leveris/library-not-found-page'

import PageTitle from './PageTitle'

const BLOCK_NAME = 'page'

/**
 * Standard Page componet
 */
export class Page extends Component {

  static propTypes = {
    history: PropTypes.object.isRequired,
    error: PropTypes.bool,
    loading: PropTypes.bool,
    heading: PropTypes.node,
    headingClassName: PropTypes.string,
    actionButton: PropTypes.node,
    actionButtonText: PropTypes.node,
    actionButtonClassName: PropTypes.string,
    contentClassName: PropTypes.string,
    contentAreaClassName: PropTypes.string,
    baseClassName: PropTypes.string,
    subHeadingClassName: PropTypes.string,
    subHeading: PropTypes.node,
    onButtonClick: PropTypes.func,
    statusCode: PropTypes.number,
    onRefresh: PropTypes.func,
    removeAllNotifications: PropTypes.func,
    hasSidebar: PropTypes.bool,
    disableFrame: PropTypes.bool,
    title: PropTypes.string,
  }

  static defaultProps = {
    error: false,
    loading: false,
    heading: undefined,
    headingClassName: undefined,
    actionButton: undefined,
    actionButtonText: undefined,
    actionButtonClassName: undefined,
    contentClassName: undefined,
    contentAreaClassName: undefined,
    subHeadingClassName: undefined,
    subHeading: undefined,
    onButtonClick: undefined,
    statusCode: undefined,
    onRefresh: undefined,
    removeAllNotifications: undefined,
    hasSidebar: false,
    disableFrame: false,
    baseClassName: BLOCK_NAME,
    title: undefined,
  }

  /**
   * Scroll to top when redirect PUSH action
   */
  componentDidMount() {
    const {
      history: {
        action,
      } = {},
    } = this.props

    if (action !== undefined && action !== 'POP') {
      window.scrollTo(0, 0)
    }
  }

  /**
   * Render add button
   *
   * @return {ReactNode}
   */
  renderAddButton() {
    const {
      actionButton,
      actionButtonText,
      actionButtonClassName,
      onButtonClick,
      baseClassName,
    } = this.props

    if (actionButton) {
      return actionButton

    } else if (actionButtonText) {

      const actionButtonClasses = composeClassName(
        `${BLOCK_NAME}__button_add`,
        `${baseClassName}__button_add`,
        actionButtonClassName,
      )

      return (
        <Button
          className={actionButtonClasses}
          option={BUTTON_OPTIONS.SECONDARY}
          onClick={onButtonClick}
        >
          {actionButtonText}
        </Button>
      )

    } else {
      return false
    }

  }

  /**
   * Render component
   *
   * @return {ReactNode}
   */
  render() {
    const {
      heading,
      headingClassName,
      contentClassName,
      contentAreaClassName,
      children,
      baseClassName,
      subHeadingClassName,
      subHeading,
      loading,
      error,
      statusCode,
      onRefresh,
      removeAllNotifications,
      hasSidebar,
      disableFrame,
      title,
    } = this.props

    const headingClasses = composeClassName(
      `${BLOCK_NAME}__heading`,
      `${baseClassName}__heading`,
      headingClassName,
    )

    const baseHeadingRowClassName = `${BLOCK_NAME}__heading-row`
    const headingRowClasses = composeClassName(
      baseHeadingRowClassName,
      `${baseClassName}__heading-row`,
      subHeading && `${baseHeadingRowClassName}_sub-heading`,
    )

    const contentAreaClasses = composeClassName(
      `${BLOCK_NAME}__content-area`,
      `${baseClassName}__content-area`,
      contentAreaClassName,
    )

    const contentClasses = composeClassName(
      `${BLOCK_NAME}__content`,
      `${baseClassName}__content`,
      disableFrame && `${BLOCK_NAME}__content_no-frame`,
      contentClassName,
      hasSidebar && `${BLOCK_NAME}_has-sidebar`,
    )

    const subHeadingClasses = composeClassName(
      `${BLOCK_NAME}__sub-heading`,
      `${baseClassName}__sub-heading`,
      subHeadingClassName,
    )

    const groupClasses = composeClassName(
      BLOCK_NAME,
      baseClassName,
    )

    const actionButtonContent = this.renderAddButton()

    if (error && isDefined(statusCode)) {
      switch (statusCode) {
        case AS_API_ERROR_STATUS_GONE:
        case AS_API_ERROR_STATUS_NOT_FOUND:
        case AS_API_ERROR_STATUS_BAD_REQUEST:
          return (
            <NotFoundPage
              onLeave={removeAllNotifications}
            />
          )
      }
    }

    if (loading || error) {
      return (
        <LoadStatus
          error={error}
          loading={loading}
          onRefresh={onRefresh}
          pageStatus
        />
      )
    }

    return (
      <div className={groupClasses}>
        <PageTitle
          title={title}
          heading={heading}
        />
        <div className={headingRowClasses}>
          <div className={headingClasses}>
            {heading}
          </div>

          {actionButtonContent && (
            <div className={`${BLOCK_NAME}__buttons`}>
              {actionButtonContent}
            </div>
          )}

        </div>
        {subHeading && (
          <div className={subHeadingClasses}>
            {subHeading}
          </div>
        )}
        <div className={contentAreaClasses}>
          <div className={contentClasses}>
            {children}
          </div>
        </div>
      </div>
    )
  }
}

const mapDispatchToProps = {
  removeAllNotifications,
}

export default connect(undefined, mapDispatchToProps)(injectRouter(Page))
