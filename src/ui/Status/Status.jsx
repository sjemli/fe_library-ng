import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage, { messageShape } from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import {
  isIntlMessage,
} from '@leveris/library-utils/common'

import { STATUS_USAGE, MODIFIERS } from './constants'

const bem = createBem('lib-status')

/**
 * Status component
 * @example config example
 * config = {
 *   EXPIRED: {
 *     message: messages[`status-${STATUS.EXPIRED}`],
 *     modifier: Status.MODIFIERS.EXPIRED,
 *   },
 *   CLOSED: {
 *     message: messages[`status-${STATUS.EXPIRED}`],
 *     modifier: Status.MODIFIERS.EXPIRED,
 *   },
 *   DEFAULT: {
 *     message: messages[`status-${STATUS.DEFAULT}`],
 *     modifier: Status.MODIFIERS.DEFAULT,
 *   },
 * }
 */
export class Status extends PureComponent {

  static propTypes = {
    status: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
      PropTypes.bool,
      PropTypes.symbol,
    ]).isRequired,
    config: PropTypes.shape({
      message: messageShape,
      modifier: PropTypes.string,
    }),
    usage: PropTypes.string,
  }

  static defaultProps = {
    config: {},
    usage: STATUS_USAGE.TABLE,
  }

  static STATUS_USAGE = STATUS_USAGE
  static MODIFIERS = MODIFIERS

  /**
   * Render product status
   * @return {ReactElement}
   */
  render() {
    const {
      status,
      className,
      usage,
      config,
    } = this.props

    const currentStatus = config[status] || {}

    const message = isIntlMessage(currentStatus.message)
      ? <FormattedMessage {...currentStatus.message} />
      : status

    const classes = composeClassName(
      bem(usage, currentStatus.modifier || status.toLowerCase()),
      className,
    )

    return (
      <div className={classes}>
        {message}
      </div>
    )
  }
}

export default Status
