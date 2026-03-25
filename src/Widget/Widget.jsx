import React, { Component } from 'react'
import PropTypes from 'prop-types'

import Tooltip from '@leveris/library-tooltip'
import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'
import Line from '@leveris/library-line'
import LoadStatus from '@leveris/library-load-status'

/**
 * Widget component
 */
export class Widget extends Component {
  static WIDTH_MODIFIER = {
    3: 'width-3',
    6: 'width-6',
    9: 'width-9',
    12: 'width-12',
    15: 'width-15',
    16: 'width-16',
    FULL: 'width-full',
  }

  /**
   * Height setting 0 to 3
   * Special settings
   * auto -> set height to auto,
   * autoBorderred -> set height to auto but have set min height to 400 and max to height-3,
   * full -> set height to 100%
   * @static
   * @enum {string}
   */
  static HEIGHT_MODIFIER = {
    // If you need two half-widgets positioned below each other (on Dashboard),
    // use WidgetZeroHeightGroup as a container for each pair.
    // Single half-widget can be used alone, the space below it then will be empty.
    0: 'height-0',
    1: 'height-1',
    2: 'height-2',
    3: 'height-3',
    auto: 'height-auto',
    autoBorderred: 'height-auto-borderred',
    full: 'height-full',
  }

  static WITH_FOOTER_BUTTONS_MODIFIER = 'with-footer-buttons'

  static SCROLLABLE = 'scrollable'
  static HORIZONTALLY_SCROLLABLE = 'horizontal-scroll'

  static MODIFIERS = {
    NO_PADDING: 'no-padding',
  }

  static propTypes = {
    blockName: PropTypes.string,
    title: PropTypes.node,
    className: PropTypes.string,
    contentClassName: PropTypes.string,
    footerClassName: PropTypes.string,
    headingClassName: PropTypes.string,
    titleClassName: PropTypes.string,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    footerButtons: PropTypes.node,
    hideBorderLine: PropTypes.bool,
    showTitleIcon: PropTypes.bool,
    showTooltip: PropTypes.bool,
    loading: PropTypes.bool,
    nodeAfterTitle: PropTypes.node,
    error: PropTypes.bool,
    onRefresh: PropTypes.func,
    withHeadingBackground: PropTypes.bool,
  }

  static defaultProps = {
    blockName: 'ldb-lib-widget',
    title: undefined,
    className: undefined,
    contentClassName: undefined,
    footerClassName: undefined,
    headingClassName: undefined,
    titleClassName: undefined,
    modifiers: undefined,
    footerButtons: undefined,
    hideBorderLine: false,
    showTitleIcon: false,
    showTooltip: false,
    loading: false,
    nodeAfterTitle: undefined,
    error: false,
    onRefresh: undefined,
    withHeadingBackground: false,
  }

  /**
   * Render content
   * @returns {ReactElement}
   */
  renderContent() {
    const {
      children,
      loading,
      error,
      onRefresh,
    } = this.props

    if (loading || error) {
      return (
        <LoadStatus
          error={error}
          loading={loading}
          onRefresh={onRefresh}
          widgetStatus
        />
      )
    }

    return children
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      blockName,
      className,
      title,
      modifiers,
      footerButtons,
      hideBorderLine,
      showTitleIcon,
      showTooltip,
      loading,
      nodeAfterTitle,
      contentClassName,
      footerClassName,
      headingClassName,
      titleClassName,
      withHeadingBackground,
    } = this.props

    const mainClasses = composeClassName(
      blockName,
      className,
      footerButtons && `${blockName}_${Widget.WITH_FOOTER_BUTTONS_MODIFIER}`,
      composeModifiersClassName(blockName, modifiers),
    )

    const titleClasses = showTitleIcon
      ? composeClassName(`${blockName}__title`, `${blockName}__title_with_icon`, titleClassName)
      : composeClassName(`${blockName}__title`, titleClassName)

    const headingClasses = composeClassName(
      `${blockName}__heading`,
      headingClassName,
      withHeadingBackground && `${blockName}__heading_with-heading-background`
    )

    const contentClasses = composeClassName(
      `${blockName}__content`,
      contentClassName,
    )

    const footerClasses = composeClassName(
      `${blockName}__footer`,
      footerClassName,
    )

    return (
      <div
        className={mainClasses}
        ref={node => this.node = node}
      >
        <div className={headingClasses}>
          {
            title && showTooltip ? (
              <Tooltip
                placement={Tooltip.TOOLTIP_PLACEMENT.BOTTOM_LEFT}
                overlay={<span>{title}</span>}
                overlayClassName={`${blockName}__tooltip`}
              >
                <h3 className={titleClasses}>
                  {title}
                </h3>
              </Tooltip>
            ) : (
              <h3 className={titleClasses}>
                {title}
              </h3>
            )
          }
          {
            showTitleIcon &&
            <div className={`${blockName}__title-icon-container`}>
              <span><i className={`${blockName}__title-icon`} /></span>
            </div>
          }

          {/* Same ReactNode after widget title h3 */}
          {nodeAfterTitle}

          {hideBorderLine === false && <Line className={`${blockName}__line`} />}
        </div>
        <div className={contentClasses}>
          {this.renderContent()}
        </div>
        {!loading && footerButtons &&
          <div className={footerClasses}>
            {footerButtons}
          </div>
        }
      </div>
    )
  }
}

export default Widget
