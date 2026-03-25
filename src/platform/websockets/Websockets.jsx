import { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import {
  prefixedRelativeUrl,
  decorate,
} from '@leveris/library-utils/common'

import {
  openWebsocketChannel,
  closeWebsocketChannel,
} from './actions'

/**
 * Websockets
 */
export class Websockets extends PureComponent {
  static propTypes = {
    openWebsocketChannel: PropTypes.func.isRequired,
    closeWebsocketChannel: PropTypes.func.isRequired,
    endpoint: PropTypes.shape({
      path: PropTypes.string.isRequired,
      method: PropTypes.string,
    }).isRequired,
  }

  /**
   * Sets user dropdown title
   */
  componentDidMount() {
    this.openWebsocket()
  }

  /**
   * Component will unmount
   */
  componentWillUnmount() {
    this.closeWebsocket()
  }

  /**
   * Get websocket connention object
   *
   * @return {Object}
   */
  getWebsocketConnection() {
    const {
      endpoint,
    } = this.props

    const websocketURL = prefixedRelativeUrl(endpoint.path)

    if (websocketURL) {
      return {
        url: `wss://${location.host}${websocketURL}`,
      }
    }
  }

  /**
   * Open websocket connection
   */
  openWebsocket () {
    const {
      openWebsocketChannel,
    } = this.props

    const wsConnectionObject = this.getWebsocketConnection()

    if (wsConnectionObject) {
      const {
        url,
        protocol,
      } = wsConnectionObject

      const wsProxyTarget = process.env.WS_PROXY_TARGET

      const updatedUrl = process.env.NODE_ENV === 'development'
        && wsProxyTarget
        ? this.composeDevUrl(url, wsProxyTarget)
        : url

      openWebsocketChannel(updatedUrl, protocol)
    }
  }

  /**
   * Compose url for development from the ws proxy and the real url
   * @param {string} url
   * @param {string} wsProxyTarget
   * @returns {string}
   */
  composeDevUrl(url, wsProxyTarget) {
    const regex = new RegExp(/.*?[^\/]\/(?!\/)/)
    return wsProxyTarget.match(regex)
      ? url.replace(regex, wsProxyTarget)
      : url.replace(regex, `${wsProxyTarget}/`)
  }

  /**
   * close websocket connection
   */
  closeWebsocket () {
    const {
      closeWebsocketChannel,
    } = this.props

    const wsConnectionObject = this.getWebsocketConnection()

    if (wsConnectionObject) {
      const {
        url,
        protocol,
      } = wsConnectionObject

      closeWebsocketChannel(url, protocol)
    }
  }

  /**
   * Renders websocket
   * @returns {ReactElement}
   */
  render() {
    return false
  }
}

const mapDispatchToProps = {
  openWebsocketChannel,
  closeWebsocketChannel,
}

export default decorate(
  connect(undefined, mapDispatchToProps),
)(Websockets)

