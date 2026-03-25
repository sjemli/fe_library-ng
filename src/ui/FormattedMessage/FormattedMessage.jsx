import React, {
  Component,
  Fragment,
  createElement,
  isValidElement,
} from 'react'
import PropTypes from 'prop-types'
import {
  injectIntl,
} from 'react-intl'

import {
  isIntlMessage,
  isDefined,
} from '@leveris/library-utils/common'
import {
  isPlainObject,
} from '@leveris/library-utils/object'

/**
 * Translation message component
 */
export class FormattedMessage extends Component {

  static propTypes = {
    tagName: PropTypes.string,
    id: PropTypes.string,
    description: PropTypes.string,
    defaultMessage: PropTypes.string,
    values: PropTypes.object,
    intl: PropTypes.object,
  }

  static defaultProps = {
    tagName: undefined,
    id: undefined,
    description: undefined,
    defaultMessage: undefined,
    values: {},
    intl: {},
  }

  /**
   * Format the message then split it into parts
   * Use parts as children in createElement
   * see https://github.com/yahoo/react-intl/blob/master/src/components/message.js#L115
   *
   * @param {Object} messageDescription
   * @param {Object} values
   * @param {function} formatMessage
   * @returns {ReactNode}
   */
  getMessageWithElementValues(messageDescription, values, formatMessage) {
    // Creates a token with a random UID that should not be guessable or
    // conflict with other parts of the `message` string.
    const uid = Math.floor(Math.random() * 0x10000000000).toString(16)

    const  generateToken = (() => {
      let counter = 0
      return () => `ELEMENT-${uid}-${(counter += 1)}`
    })()

    // Splitting with a delimiter to support IE8. When using a regex
    // with a capture group IE8 does not include the capture group in
    // the resulting array.
    const tokenDelimiter = `@__${uid}__@`
    const tokenizedValues = {}
    const elements = {}

    // Iterates over the `props` to keep track of any React Element
    // values so they can be represented by the `token` as a placeholder
    // when the `message` is formatted. This allows the formatted
    // message to then be broken-up into parts with references to the
    // React Elements inserted back in.
    Object.keys(values).forEach(name => {
      const value = values[name]

      if (isValidElement(value)) {
        const token = generateToken()
        tokenizedValues[name] = tokenDelimiter + token + tokenDelimiter
        elements[token] = value

      } else {
        tokenizedValues[name] = value
      }
    })

    const formattedMessage = formatMessage(messageDescription, tokenizedValues || values)

    let nodes

    const hasElements = elements && Object.keys(elements).length > 0
    if (hasElements) {
      // Split the message into parts so the React Element values captured
      // above can be inserted back into the rendered message. This
      // approach allows messages to render with React Elements while
      // keeping React's virtual diffing working properly.
      nodes = formattedMessage
        .split(tokenDelimiter)
        .filter(part => !!part)
        .map(part => elements[part] || part)
    } else {
      nodes = [formattedMessage]
    }

    // Needs to use `createElement()` instead of JSX, otherwise React will
    // warn about a missing `key` prop with rich-text message formatting.
    return createElement(Fragment, null, ...nodes)
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      tagName,
      id,
      defaultMessage,
      description,
      values,
      intl: {
        formatMessage,
      },
      ...props
    } = this.props

    const messageDescription = {
      id,
      defaultMessage,
      description,
    }

    if (isIntlMessage(messageDescription) === false) {
      return false
    }

    const Tag = tagName || 'span'

    // if any of the values are react element, we have to deal with the message differently
    const formattedMessage = isPlainObject(values)
      && Object.keys(values).some(val => isValidElement(values[val])) !== -1
      ? this.getMessageWithElementValues(messageDescription, values, formatMessage)
      : formatMessage(messageDescription, values)

    // Fragment can be returned only if there are no props
    // because Fragment supports only 'key' and 'children' props
    if (!isDefined(tagName) && Object.keys(props).length === 0) {
      return (
        <Fragment>
          {formattedMessage}
        </Fragment>
      )
    }

    return (
      <Tag {...props} >
        {formattedMessage}
      </Tag>
    )
  }

}

export default injectIntl(FormattedMessage)
