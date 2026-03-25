import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Map } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import { isUndefined, isFunction } from '@leveris/library-utils/common'
import {
  bindFunction,
  reportError,
  ERROR_CATEGORY,
} from '@leveris/library-utils/errors'
import Anchor from '@leveris/library-anchor'
import FormattedMessage from '@leveris/library-formatted-message'
import Tooltip from '@leveris/library-tooltip'

import injectRouter from './injectRouter'
import messages from './messages'
import { resolveRoutePath } from './utils'

/**
 * AppStore router Link component
 */
export class Link extends Component {
  static propTypes = {
    to: PropTypes.string.isRequired,
    linkTo: PropTypes.func.isRequired,
    goTo: PropTypes.func.isRequired,
    params: PropTypes.object,
    paramsQuery: PropTypes.object,
    onClick: PropTypes.func,
    pathStructure: ImmutablePropTypes.map,
  }

  static defaultProps = {
    params: undefined,
    paramsQuery: undefined,
    onClick: undefined,
    pathStructure: Map(),
  }

  static MODIFIERS = Anchor.MODIFIERS

  /**
   * @constructor
   * @extends {React.Component}
   */
  constructor() {
    super(...arguments)

    this.handleOnClick = bindFunction(this.handleOnClick, this)
  }

  /**
   * Handle anchor click
   *
   * @param {SyntheticEvent} event
   * @return {boolean}
   */
  handleOnClick(event) {
    const {
      to,
      goTo,
      params,
      paramsQuery,
      onClick,
    } = this.props
    var useGoTo = true

    if (isFunction(onClick)) {
      const result = onClick(...arguments)
      // Same function like normal anchor
      useGoTo = isUndefined(result) ? useGoTo : result
    }

    if (useGoTo) {
      event.preventDefault()
      goTo(to, params, paramsQuery)
    }

    return useGoTo
  }

  /**
   * Component render function
   *
   * @return {ReactElement}
   */
  render() {
    const {
      to,
      linkTo,
      params,
      paramsQuery,
      pathStructure,
      children,
      ...props
    } = this.props

    const path = resolveRoutePath(pathStructure, to.split('.'))
    const pathNotFound = isUndefined(path)

    if (pathNotFound) {
      const errorData = {
        to,
        pathStructure: pathStructure.toJS(),
      }
      reportError(ERROR_CATEGORY.ROUTER, 'Linked path not found in paths', null, errorData)

      return (
        <Anchor
          {...props}
          disabled={pathNotFound}
          href={linkTo(to, params, paramsQuery)}
          onClick={this.handleOnClick}
        >
          <Tooltip
            tooltipContent={
              <FormattedMessage {...messages.linkedPathNotFound} />
            }
          >
            {children}
          </Tooltip>
        </Anchor>

      )
    }

    return (
      <Anchor
        {...props}
        href={linkTo(to, params, paramsQuery)}
        onClick={this.handleOnClick}
      >
        {children}
      </Anchor>
    )
  }
}

const withRouter = injectRouter(Link)
withRouter.MODIFIERS = Link.MODIFIERS

export default withRouter
