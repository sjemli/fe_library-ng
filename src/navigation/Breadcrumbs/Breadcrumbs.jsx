import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Map } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { push } from 'connected-react-router'

import { bindFunction } from '@leveris/library-utils/errors'
import {
  prefixedRelativeUrl,
  joinRelativeURL,
  decorate,
} from '@leveris/library-utils/common'
import {
  injectRouter,
} from '@leveris/platform-router'

import FormattedMessage from '@leveris/library-formatted-message'
import Anchor from '@leveris/library-anchor'

import { breadcrumbsSelector } from './selectors'
import messages from './messages'

const BASE_CLASS = 'navigation-breadcrumbs'

/**
 * Breadcrumbs container
 */
class Breadcrumbs extends Component {

  static propTypes = {
    linkTo: PropTypes.func.isRequired,
    location: PropTypes.object.isRequired,
    customBreadcrumbsMessages: PropTypes.object,
    menus: ImmutablePropTypes.map,
    menuName: PropTypes.string,
    content: PropTypes.array,
    push: PropTypes.func.isRequired,
    activeLanguage: PropTypes.string,
  }

  static defaultProps = {
    menus: Map(),
    menuName: '',
    content: undefined,
    activeLanguage: undefined,
    customBreadcrumbsMessages: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.anchorRef = React.createRef()
    this.handleClick = bindFunction(this.handleClick, this)
    this.handleFocus = bindFunction(this.handleFocus, this)
  }

  /**
   * Handle focus on component did mount
   */
  componentDidMount() {
    this.handleFocus()
  }

  /**
   * Handle focus on component did update
   * @param {Object} prevProps
   */
  componentDidUpdate(prevProps) {
    if (this.props.location.pathname !== prevProps.location.pathname) {
      this.handleFocus()
    }
  }

  /**
   * Handle focus
   */
  handleFocus() {
    if (this.anchorRef.current) {
      this.anchorRef.current.focus()
    }
  }

  /**
   * Handle clicking on a breadcrumb
   *
   * @param {SyntheticEvent} event
   */
  handleClick(event) {
    const {
      currentTarget: { pathname: path },
    } = event

    event.preventDefault()

    this.props.push(path)
  }

  /**
   * Get breadcrumb content;
   * Look for the message in breadcrumbMessages (check in this order):
   * - is the message name exactly the same as the path?
   * - is the message name exactly the same as the current location name?
   * - is the message name the same as the path with some of the locations replaced with '*'?
   *
   * @param {string} name
   * @param {string} path
   * @returns {ReactNode}
   */
  getBreadcrumbContent(name, path) {
    const {
      customBreadcrumbsMessages  = {},
      activeLanguage,
    } = this.props

    const breadcrumbMessage = customBreadcrumbsMessages[path] || customBreadcrumbsMessages[name]
    if (breadcrumbMessage) {
      return <FormattedMessage {...breadcrumbMessage} />
    } else {
      const locationArr = path.split('/').filter(item => item !== '' && item !== activeLanguage)

      const messageKey = Object.keys(customBreadcrumbsMessages)
        .find(messageName => {
          const messageArr = messageName.split('/').filter(item => item !== '')
          return messageArr.length === locationArr.length
            && messageArr.every((current, index) =>
              current === '*' || current === locationArr[index]
            )
        })

      if (messageKey) {
        return (
          <FormattedMessage
            {...customBreadcrumbsMessages[messageKey]}
            values={{
              value: name,
            }}
          />
        )
      } else {
        return false
      }
    }
  }

  /**
   * Prepare breadcrumbs from location pathname
   * @param {string} pathname
   * @returns {Array}
   */
  prepareBreadcrumbs(pathname) {
    const locationArr = pathname.split('/')
      .filter(loc => loc !== '')

    // we don't want to show breadcrumbs on dashboard
    if (locationArr.length < 1
      || (locationArr.length === 1 && locationArr[0] === this.props.activeLanguage)) {
      return []
    }

    var path = prefixedRelativeUrl()

    return locationArr.reduce((reduced, current) => {
      const testPath = joinRelativeURL(path, current)
      const content =
        this.getBreadcrumbContent(current, testPath.replace(prefixedRelativeUrl(), ''))

      // if a message is missing for a single breadcrumb
      // don't render breadcrumbs at all
      if (content === false) {
        path = testPath
        return reduced
      }

      reduced.push({
        linkTo: path,
        content,
      })
      path = testPath
      return reduced
    }, [{
      linkTo: path,
      content: <FormattedMessage {...messages.home} />,
    }])
  }

  /**
   * Render element
   *
   * @return {ReactElement}
   */
  render() {
    const {
      menus,
      menuName,
      location: { pathname },
    } = this.props

    const pathPrefix = prefixedRelativeUrl()
    const pathWithoutPrefix = pathname.replace(pathPrefix, '')
    const content = this.prepareBreadcrumbs(pathWithoutPrefix)

    const menuItems = content
      ? content
      : menus.get(menuName, [])

    if (!Array.isArray(menuItems) || menuItems.length === 0) {
      return false
    }

    return (
      <ol className={BASE_CLASS}>
        {menuItems.map(item => (
          <li
            key={item.key || item.linkTo}
            className={`${BASE_CLASS}__item`}
          >
            <Anchor
              href={item.linkTo}
              onClick={this.handleClick}
              anchorRef={ref => (this.anchorRef.current = ref)}
            >
              {item.content}
            </Anchor>
          </li>
        ))}
      </ol>
    )
  }

}

const mapDispatchToProps = {
  push,
}

export default decorate(
  connect(breadcrumbsSelector, mapDispatchToProps),
  injectRouter,
)(Breadcrumbs)
