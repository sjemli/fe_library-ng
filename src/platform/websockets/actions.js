import {
  AS_WEBSOCKET_ERROR,
  AS_WEBSOCKET_OPEN_CHANNEL,
  AS_WEBSOCKET_CHANNEL_OPENED,
  AS_WEBSOCKET_CLOSE_CHANNEL,
  AS_WEBSOCKET_CHANNEL_CLOSED,
  AS_WEBSOCKET_SEND_MESSAGE,
  AS_WEBSOCKET_MESSAGE_SENT,
  AS_WEBSOCKET_MESSAGE_RECEIVED,
  AS_WEBSOCKET_CALL,
  AS_WEBSOCKET_INVALID_ACTION,
  AS_PROLONG_WEBSOCKET_AUTH,
  AS_COULD_NOT_OPEN_WEBSOCKET_CHANNEL,
} from './constants'

/**
 * Decorates an action for websocket middleware
 *
 * @param {Object} action
 * @param {Object} payload
 * @returns {Object}
 */
export const createModuleSocketAction = (action, payload) => ({
  ...action,
  category: AS_WEBSOCKET_CALL,
  payload,
})

/**
 * Open a channel
 *
 * @param {string} url
 * @param {string} protocol
 * @returns {Object}
 */
export const openWebsocketChannel = (url, protocol) =>
  createModuleSocketAction({
    type: AS_WEBSOCKET_OPEN_CHANNEL,
    url,
    protocol,
  })

/**
 * Close an open channel
 *
 * @param {string} url
 * @param {string} protocol
 * @param {string} code
 * @param {string} reason
 * @returns {Object}
 */
export const closeWebsocketChannel = (url, protocol, code, reason) =>
  createModuleSocketAction({
    type: AS_WEBSOCKET_CLOSE_CHANNEL,
    url,
    protocol,
    code,
    reason,
  })

/**
 * Send a message through open channel
 *
 * @param {string} url
 * @param {string} protocol
 * @param {*} data
 * @param {*} payload
 * @returns {Object}
 */
export const sendWebsocketMessage = (url, protocol, data, payload) =>
  createModuleSocketAction({
    type: AS_WEBSOCKET_SEND_MESSAGE,
    url,
    protocol,
    data,
    payload,
  })

/**
 * Prolong authentication for authenicated open channels
 *
 * @param {string} url
 * @param {string} protocol
 * @param {*} data
 * @returns {Object}
 */
export const prolongWebsocketAuthenication = (url, protocol, data) =>
  createModuleSocketAction({
    type: AS_PROLONG_WEBSOCKET_AUTH,
    url,
    protocol,
    data,
  })

/**
 * Couldn't open new channel
 *
 * @param {string} url
 * @param {string} protocol
 * @param {Object} event
 * @returns {Object}
 */
export const couldNotOpenChannel = (url, protocol, event) => ({
  type: AS_COULD_NOT_OPEN_WEBSOCKET_CHANNEL,
  url,
  protocol,
  event,
})

/**
 * Error action
 *
 * @param {string} url
 * @param {string} protocol
 * @param {Object} event
 * @returns {Object}
 */
export const websocketError = (url, protocol, event) => ({
  type: AS_WEBSOCKET_ERROR,
  url,
  protocol,
  event,
})

/**
 * Channel was opened
 *
 * @param {string} url
 * @param {string} protocol
 * @param {Object} event
 * @returns {Object}
 */
export const websocketChannelOpened = (url, protocol, event) => ({
  type: AS_WEBSOCKET_CHANNEL_OPENED,
  url,
  protocol,
  event,
})

/**
 * A channel was closed
 *
 * @param {string} url
 * @param {string} protocol
 * @param {Object} event
 * @returns {Object}
 */
export const websocketChannelClosed = (url, protocol, event) => ({
  type: AS_WEBSOCKET_CHANNEL_CLOSED,
  url,
  protocol,
  event,
})

/**
 * Websocket message was sent
 *
 * @param {string} url
 * @param {string} protocol
 * @param {*} data
 * @returns {Object}
 */
export const websocketMessageSent = (url, protocol, data) => ({
  type: AS_WEBSOCKET_MESSAGE_SENT,
  url,
  protocol,
  data,
})

/**
 * Message received in open channel
 *
 * @param {string} url
 * @param {string} protocol
 * @param {*} data
 * @returns {Object}
 */
export const websocketMessageReceived = (url, protocol, data) => ({
  type: AS_WEBSOCKET_MESSAGE_RECEIVED,
  url,
  protocol,
  data,
})

/**
 * Invalid action
 *
 * @param {Object} action
 * @returns {Object}
 */
export const invalidAction = action => ({
  type: AS_WEBSOCKET_INVALID_ACTION,
  action,
})
