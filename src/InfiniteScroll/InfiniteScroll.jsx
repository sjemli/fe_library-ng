import React, { PureComponent, Fragment } from 'react'
import { findDOMNode } from 'react-dom'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction } from '@leveris/library-utils/common'

/**
 * Infinite scroll component
 */
export class InfiniteScroll extends PureComponent {
  static propTypes = {
    onLoadMore: PropTypes.func.isRequired,
    pageStart: PropTypes.number,
    hasMore: PropTypes.bool,
    threshold: PropTypes.number,
    loader: PropTypes.node,
    children: PropTypes.node,
  }

  static defaultProps = {
    pageStart: 0,
    hasMore: false,
    threshold: 250,
    loader: false,
    children: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.pageLoaded = 0
    this.handleOnScroll = bindFunction(this.handleOnScroll, this)
  }

  /**
   * Component did mount
   * Register event listener
   */
  componentDidMount() {
    this.pageLoaded = this.props.pageStart
    this.attachScrollListener()
  }

  /**
   * Component did update
   * Register event lister when component did updated
   */
  componentDidUpdate() {
    this.attachScrollListener()
  }

  /**
   * Component will unmount
   * Unregister event listener
   */
  componentWillUnmount() {
    this.detachScrollListener()
  }

  /**
   * Scroll listener handler
   */
  handleOnScroll() {
    const {
      onLoadMore,
      threshold,
    } = this.props
    // eslint-disable-next-line react/no-find-dom-node
    const el = findDOMNode(this)
    const scrollEl = window
    const documentElement = (document.documentElement || document.body.parentNode || document.body)

    const scrollTop = (scrollEl.pageYOffset !== undefined)
      ? scrollEl.pageYOffset
      : documentElement.scrollTop
    const offset = this.calculateTopPosition(el) + el.offsetHeight - scrollTop - window.innerHeight

    if (offset <= threshold) {
      this.detachScrollListener()

      if (isFunction(onLoadMore)) {

        // Fix Table scroll little up
        setTimeout(() => {
          window.scrollTo(window.pageXOffset, window.pageYOffset - 250)
        }, 100)
        onLoadMore(this.pageLoaded = this.pageLoaded + 1)
      }
    }
  }

  /**
   * Helper function for register listener
   */
  attachScrollListener() {
    if (this.props.hasMore === false) {
      return
    }
    window.addEventListener('scroll', this.handleOnScroll)
    window.addEventListener('resize', this.handleOnScroll)
  }

  /**
   * Helper function for unregister listener
   */
  detachScrollListener() {
    window.removeEventListener('scroll', this.handleOnScroll)
    window.removeEventListener('resize', this.handleOnScroll)
  }

  /**
   * Calculate top position
   * @param {Element} el
   * @return {number}
   */
  calculateTopPosition(el) {
    if (!el) {
      return 0
    }
    return el.offsetTop + this.calculateTopPosition(el.offsetParent)
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      hasMore,
      loader,
      children,
    } = this.props

    return (
      <Fragment>
        {children}
        {hasMore && loader}
      </Fragment>
    )
  }
}

export default InfiniteScroll
