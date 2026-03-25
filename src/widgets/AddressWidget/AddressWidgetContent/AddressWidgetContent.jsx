import React, { Component } from 'react'

import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import EmptyList from '@leveris/library-ui-empty-list'

import messages from './messages'

const bem = createBem('lib-address-widget-content')

/**
 * Address widget content wrapping component
 */
export default class AddressWidgetContent extends Component {

  static propTypes = {
    contentDependentModifier: PropTypes.string,
    isEmpty: PropTypes.bool,
    map: PropTypes.node,
    contentWrapperClassName: PropTypes.string,
    mapClassName: PropTypes.string,
  }

  static defaultProps = {
    contentDependentModifier: undefined,
    isEmpty: undefined,
    map: undefined,
    contentWrapperClassName: undefined,
    mapClassName: undefined,
  }

  /**
   * @return {ReactElement}
   */
  render() {
    const {
      map,
      children,
      contentWrapperClassName,
      mapClassName,
      isEmpty,
      contentDependentModifier,
    } = this.props

    const contentWrapperClasses = composeClassName(
      bem(undefined, [contentDependentModifier]),
      contentWrapperClassName,
    )

    const mapClasses = composeClassName(
      bem('map', [contentDependentModifier]),
      mapClassName,
    )

    const mapSection = map && (
      <div className={mapClasses}>
        {map}
      </div>
    )

    const contentSection = children && (
      <div className={bem('content', [contentDependentModifier])}>
        <div className={bem('scrollable')}>
          {isEmpty
            ? <EmptyList
              className={bem('empty-list-content')}
              message={<FormattedMessage {...messages.noData} />}
              image={EmptyList.IMAGES.NEUTRAL_EMOJI}
              size={EmptyList.SIZES.L}
            />
            : children}
        </div>
      </div>
    )

    return (
      <div className={contentWrapperClasses}>
        {mapSection}
        {contentSection}
      </div>
    )
  }
}
