import { isEmptyString } from '@leveris/library-utils/common'
import { isPlainObject } from '@leveris/library-utils/object'
import {
  reportError,
  ERROR_CATEGORY,
  LOG_LEVEL,
} from '@leveris/library-utils/errors'
import {
  getToken,
} from '@leveris/platform-auth/utils'
import {
  AS_SESSION_PROLONG_SUCCESS,
} from '@leveris/platform-session'

import {
  AS_WEBSOCKET_OPEN_CHANNEL,
  AS_WEBSOCKET_CLOSE_CHANNEL,
  AS_WEBSOCKET_SEND_MESSAGE,
  AS_WEBSOCKET_CALL,
  AS_PROLONG_WEBSOCKET_AUTH,
  CLOSE_ABNORMAL,
  // RECONNECT_TIMEOUT
} from './constants'
import {
  invalidAction,
  websocketError,
  websocketChannelOpened,
  websocketChannelClosed,
  websocketMessageSent,
  websocketMessageReceived,
  couldNotOpenChannel,
} from './actions'

const openChannels = {}

const registeredCallbacks = {}

/**
 * Construct channel name
 *
 * @param {string} url
 * @param {string} protocol
 * @return {string}
 */
const constructChannelName = (url, protocol) =>
  `${url}_${protocol}`

/**
 * Generate standard authentication message
 *
 * @return {string}
 */
const getAuthMessage = () => {
  const message = {
    authorization: getToken(),
  }

  if (message.authorization) {
    return JSON.stringify(message)
  }

  return ''
}

/**
 * Prolong the authentication of each channel
 * by sending standard authentication message
 *
 * @param {Object} state
 */
const prolongAuth = state => {
  Object.keys(openChannels).forEach(channel => {
    openChannels[channel].send(getAuthMessage(state))
  })
}

/**
 * Validate websocket action
 *
 * @param {Object} action
 * @returns {boolean}
 */
const isValidAction = action =>
  !isEmptyString(action.type)
  && !isEmptyString(action.url)

/**
 * Call the action
 *
 * @param {function} next
 * @param {function} dispatch
 * @param {Object} state
 * @param {Object} action
 * @param {*} payload
 * @returns {Object}
 */
const callWebsocketAction = (next, dispatch, state, action, payload) => {
  const {
    url,
    protocol,
    data,
  } = action

  const channelName = constructChannelName(url, protocol)
  const channel = openChannels[channelName]

  if (!channel) {
    if (action.type !== AS_WEBSOCKET_OPEN_CHANNEL) {
      return new Error('Channel doesn\'t exist')

    } else {
      openChannel(dispatch, url, protocol, state)
    }

  } else {

    switch (action.type) {

      case AS_WEBSOCKET_CLOSE_CHANNEL:
        closeChannel(channel, url, protocol, channelName, dispatch)
        break

      case AS_WEBSOCKET_SEND_MESSAGE:
        channel.send(data)
        dispatch(websocketMessageSent(url, protocol, data, payload))
        break

    }
  }
  return next(action)
}

/**
 * Create and open new channel,
 * bind channel events
 *
 * @param {function} dispatch
 * @param {string} url
 * @param {string} protocol
 * @param {Object} state
 */
const openChannel = (dispatch, url, protocol, state) => {
  const channelName = constructChannelName(url, protocol)
  const channel = new WebSocket(url, protocol)

  bindChannelEventListeners(channel, url, protocol, channelName, dispatch, state)
}

/**
 * Close channel
 *
 * @param {WebSocket} channel
 * @param {string} url
 * @param {string} protocol
 * @param {string} channelName
 * @param {function} dispatch
 */
const closeChannel = (channel, url, protocol, channelName, dispatch) => {
  delete openChannels[channelName]

  channel.close()
  dispatch(websocketChannelClosed(url, protocol))
}

/**
 * Bind event listeners to open channel
 *
 * @param {WebSocket} channel
 * @param {string} url
 * @param {string} protocol
 * @param {string} channelName
 * @param {function} dispatch
 * @param {Object} state
 */
const bindChannelEventListeners = (channel, url, protocol, channelName, dispatch, state) => {
  channel.addEventListener('open', event => {
    openChannels[channelName] = channel
    const authMessage = getAuthMessage(state)

    if (!authMessage) {
      // close channel for non authorized user
      return closeChannel(channel, url, protocol, channelName, dispatch)
    }
    channel.send(authMessage)
    return dispatch(websocketChannelOpened(url, protocol, event))
  })

  channel.addEventListener('close', event => {
    dispatch(websocketChannelClosed(url, protocol, event))
    if (openChannels[channelName]) {
      // if the channel was not closed by us,
      // try to connect again
      delete openChannels[channelName]
      reportError(
        ERROR_CATEGORY.WEBSOCKET,
        'WS: closed by server',
        null,
        { reason: event.reason },
        LOG_LEVEL.WARNING
      )

      // FIXME temporary disable websocket reconnect
      // reconnect(url, protocol, channelName, dispatch, state)

    } else if (event.code === CLOSE_ABNORMAL) {
      // if the channel was not established
      dispatch(couldNotOpenChannel(url, protocol, event))
    }
  })

  channel.addEventListener('error', event =>
    dispatch(websocketError(url, protocol, event))
  )

  channel.addEventListener('message', event => {
    let data = data = event.data
    try {
      data = JSON.parse(event.data)
    } catch (e) {
      reportError(ERROR_CATEGORY.API, 'WS: JSON parse error')
    }

    dispatch(websocketMessageReceived(url, protocol, data))

    // find callback for message type and dispatch it
    if (isPlainObject(data) && data.message) {
      const messageType = data.message
      const callbacks = registeredCallbacks[messageType]
      if (Array.isArray(callbacks)) {
        callbacks.map(callbackFunction => {
          const callback = callbackFunction(data)
          if (callback) {
            dispatch(callback)
          }
        })
      }
    }
  })
}

/**
 * Try to reconnect to a channel
 *
 * @param {string} url
 * @param {string} protocol
 * @param {string} channelName
 * @param {function} dispatch
 * @param {Object} state
 */
// @TODO: Temporarly commented out so there is no eslint error
// const reconnect = (url, protocol, channelName, dispatch, state) => {
//   openChannel(dispatch, url, protocol, state)

//   const reconnectTimeout = window.setTimeout(() => {
//     if (!openChannels[channelName]) {
//       window.clearTimeout(reconnectTimeout)

//       reconnect(url, protocol, channelName, dispatch, state)
//     }
//   }, RECONNECT_TIMEOUT)
// }

export default store => next => action => {
  // token was prolonged, it is necessary to send new token via WS
  if (action.type === AS_SESSION_PROLONG_SUCCESS) {
    prolongAuth(store.getState())
    return next(action)
  }

  // not a websocket action
  if (action.category !== AS_WEBSOCKET_CALL) {
    return next(action)
  }

  const dispatch = store.dispatch
  const state = store.getState()

  if (action.type === AS_PROLONG_WEBSOCKET_AUTH) {
    prolongAuth(state)
    return next(action)
  }

  if (isValidAction(action)) {
    return callWebsocketAction(next, dispatch, state, action, action.payload)

  } else {
    next(invalidAction(action))
    return new Error('Invalid websocket action')
  }
}

/**
 * Register callback for message type received by websocket channel
 *
 * @param {string} messageType
 * @param {function} callback - function to dispatch
 */
export const registerWebsocketCallback = (messageType, callback) => {
  if (Array.isArray(registeredCallbacks[messageType]) === false) {
    registeredCallbacks[messageType] = []
  }

  if (registeredCallbacks[messageType].indexOf(callback) === -1) {
    registeredCallbacks[messageType].push(callback)
  }
}

/**
 * Undergistered callback for message type received by websocket channel
 *
 * @param {string} messageType
 * @param {function} callback - function to remove
 */
export const unregisterWebsocketCallback = (messageType, callback) => {
  if (Array.isArray(registeredCallbacks[messageType]) === false) {
    registeredCallbacks[messageType] = []
  }
  const index = registeredCallbacks[messageType].indexOf(callback)
  if (index !== -1) {
    delete registeredCallbacks[messageType][index]
  }
}
