import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import Tooltip from '@leveris/library-tooltip'

import { composeClassName } from '@leveris/library-utils/components'

import { Link } from '@leveris/platform-router'
import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'ldb-lib-guidepost'
const bem = createBem(BLOCK_NAME)
/**
 * Classname for test backward compatibility
 */
const oldBem = createBem('ldb-lib-guidepost-widget')

/**
 * Guide post navigation component
 */
export class GuidePost extends Component {

  static propTypes = {
    menuItems: ImmutablePropTypes.listOf(
      ImmutablePropTypes.mapContains({
        id: PropTypes.string,
        linkTo: PropTypes.string,
        params: PropTypes.object,
        onClick: PropTypes.func,
        className: PropTypes.string,
        widgetClassName: PropTypes.string,
        title: PropTypes.node,
        footer: PropTypes.string,
        content: PropTypes.node,
      })
    ).isRequired,
    blockName: PropTypes.string,
    className: PropTypes.string,
    sort: PropTypes.bool,
  }

  static defaultProps = {
    blockName: BLOCK_NAME,
    className: '',
    sort: true,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.renderGuidePostItem = this.renderGuidePostItem.bind(this)
  }

  /**
   * Sort guideposts
   * Compare titles
   * @param {ImmutableMap} item1
   * @param {ImmutableMap} item2
   * @return {number}
   */
  sortGuideposts(item1, item2) {
    const title1 = item1.get('title')?.props?.defaultMessage
    const title2 = item2.get('title')?.props?.defaultMessage
    if (typeof title1 === 'string' && typeof title2 === 'string') {
      return title1.localeCompare(title2)
    }
    return 0
  }

  /**
   * Render guidepost title with tooltip
   * @param {string} title
   * @return {ReactElement}
   */
  renderTitle(title) {

    const titleClasses = composeClassName(
      bem('title'),
      oldBem('title')
    )

    const tooltipClasses = composeClassName(
      bem('title-tooltip'),
      oldBem('title-tooltip')
    )

    return (
      <Tooltip
        placement={Tooltip.TOOLTIP_PLACEMENT.BOTTOM_LEFT}
        overlay={<span>{title}</span>}
        overlayClassName={tooltipClasses}
      >
        <h3 className={titleClasses}>
          {title}
        </h3>
      </Tooltip>
    )
  }

  /**
   * Render single menu item
   *
   * @param {Map} item
   *
   * @returns {ReactElement}
   */
  renderGuidePostItem(item) {
    const id = item.get('id')
    const link = item.get('linkTo')
    const onClick = item.get('onClick')

    const classes = composeClassName(
      bem('boxed'),
      bem(`link-${id}`),
      !link && !onClick && bem('boxed_not-clickable'),
    )

    const wrapperClasses = composeClassName(
      bem('item'),
      item.get('className'),
    )

    const contentClasses = composeClassName(
      bem('content'),
      oldBem('content')
    )
    const descriptionClasses = bem('description')

    const arrowClasses = composeClassName(
      bem('arrow'),
      oldBem('title-icon')
    )
    const footerClasses = bem('footer')

    const widget = (
      <div
        className={wrapperClasses}
      >
        <div className={contentClasses}>
          <div className={bem('body')}>
            {this.renderTitle(item.get('title'))}
            <div className={descriptionClasses}>{item.get('content')}</div>
          </div>
          <div className={footerClasses}>{item.get('footer')}</div>
        </div>
        <div className={arrowClasses} />
      </div>
    )

    if (!link) {
      return (
        <div
          key={id}
          className={classes}
          onClick={onClick}
        >
          {widget}
        </div>
      )
    }

    return (
      <Link
        key={id}
        className={classes}
        to={link}
        params={item.get('params')}
      >
        {widget}
      </Link>
    )
  }

  /**
   * Render whole menu
   *
   * @returns {ReactElement}
   */
  renderGuidePost() {
    const {
      menuItems,
      sort,
    } = this.props

    return (
      sort
        ? menuItems.sort(this.sortGuideposts)
        : menuItems
    ).map(this.renderGuidePostItem)
  }

  /**
   * Render Guidepost component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      blockName,
      className,
    } = this.props

    const mainClasses = composeClassName(blockName, className)

    return (
      <div
        className={mainClasses}
      >
        {this.renderGuidePost()}
      </div>
    )
  }
}

export default GuidePost
