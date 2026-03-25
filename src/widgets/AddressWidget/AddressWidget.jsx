import React, { Component } from 'react'
import PropTypes from 'prop-types'

import Widget from '@leveris/library-widget'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import AddressWidgetContent from './AddressWidgetContent'

const BLOCK_NAME = 'lib-address-widget'
const bem = createBem(BLOCK_NAME)

/**
 * Address widget component
 */
export class AddressWidget extends Component {

  static propTypes = {
    title: PropTypes.node,
    className: PropTypes.string,
    contentWrapperClassName: PropTypes.string,
    mapClassName: PropTypes.string,
    contentClassName: PropTypes.string,
    footerClassName: PropTypes.string,
    headingClassName: PropTypes.string,
    footerButtons: PropTypes.node,
    hideBorderLine: PropTypes.bool,
    showTitleIcon: PropTypes.bool,
    showTooltip: PropTypes.bool,
    loading: PropTypes.bool,
    nodeAfterTitle: PropTypes.node,
    onRefresh: PropTypes.func,
    map: PropTypes.node,
    content: PropTypes.node,
    isEmpty: PropTypes.bool,
  }

  static defaultProps = {
    title: undefined,
    className: undefined,
    contentWrapperClassName: undefined,
    mapClassName: undefined,
    contentClassName: undefined,
    footerClassName: undefined,
    headingClassName: undefined,
    footerButtons: undefined,
    hideBorderLine: false,
    showTitleIcon: false,
    showTooltip: false,
    loading: false,
    nodeAfterTitle: undefined,
    onRefresh: undefined,
    map: undefined,
    content: undefined,
    isEmpty: undefined,
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      map,
      title,
      isEmpty,
      content,
      loading,
      footerButtons,
      footerClassName,
      className,
      contentClassName,
      contentWrapperClassName,
      mapClassName,
      headingClassName,
      hideBorderLine,
      showTitleIcon,
      showTooltip,
      nodeAfterTitle,
      onRefresh,
    } = this.props

    const hasFullWidth = map && content
    const widgetWidth = hasFullWidth ? Widget.WIDTH_MODIFIER[6] : Widget.WIDTH_MODIFIER[3]

    const contentDependentModifier = !hasFullWidth && 'single'

    const footerClasses = composeClassName(
      bem('widget-footer', [contentDependentModifier]),
      footerClassName,
    )

    const contentClasses = composeClassName(
      bem('widget-content', [contentDependentModifier]),
      contentClassName,
    )

    const headerClasses = composeClassName(
      bem('widget-header', [contentDependentModifier]),
      headingClassName,
    )

    const classes = composeClassName(
      bem(undefined, [contentDependentModifier]),
      className
    )

    return (
      <Widget
        title={title}
        className={classes}
        headingClassName={headerClasses}
        contentClassName={contentClasses}
        footerClassName={footerClasses}
        hideBorderLine={hideBorderLine}
        showTitleIcon={showTitleIcon}
        showTooltip={showTooltip}
        loading={loading}
        nodeAfterTitle={nodeAfterTitle}
        onRefresh={onRefresh}
        footerButtons={!loading && footerButtons && footerButtons}
        modifiers={[
          widgetWidth,
        ]}
        withHeadingBackground
      >
        <AddressWidgetContent
          map={map}
          isEmpty={isEmpty}
          mapClassName={mapClassName}
          contentWrapperClassName={contentWrapperClassName}
          contentDependentModifier={contentDependentModifier}
        >
          {content}
        </AddressWidgetContent>
      </Widget>
    )
  }
}

export default AddressWidget
