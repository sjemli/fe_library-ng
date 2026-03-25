import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { connect } from 'react-redux'

import Alert from '@leveris/library-alert'
import { bindFunction } from '@leveris/library-utils/errors'
import { decorate } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'

import {
  removeNotification,
  removeNotifications,
  deferNotificationRemoval,
} from './actions'
import { notificationsSelector } from './selectors'

const BLOCK_NAME = 'notification'
const bem = createBem(BLOCK_NAME)

/**
 * Element for showing notifications
 *
 */
export class Notifications extends Component {

  static propTypes = {
    notifications: ImmutablePropTypes.orderedMap.isRequired,
    removeNotification: PropTypes.func,
    removeNotifications: PropTypes.func,
    deferNotificationRemoval: PropTypes.func,
  }

  static defaultProps = {
    removeNotification: () => {},
    removeNotifications: () => {},
    deferNotificationRemoval: () => {},
  }

  /**
   * Can update container
   *
   * @param {Object} nextProps
   * @return {boolean}
   */
  shouldComponentUpdate(nextProps) {
    const notificationDuplicates = this.getDuplicateNotifications(nextProps.notifications)

    if (notificationDuplicates.length > 0) {
      this.props.removeNotifications(notificationDuplicates)
      return false
    }

    return true
  }

  /**
   * Return duplicite notifications
   *
   * @param {Immutable.OrderedMap} notifications
   * @return {Array}
   */
  getDuplicateNotifications(notifications) {
    const {
      intl: { formatMessage },
    } = this.props
    const duplicates = []
    const uniqueNotifications = {}

    notifications.valueSeq().forEach(notification => {
      let notificationText = notification.get('text')

      //This is ugly hack how to identify FormattedMessage component and get translated text from it
      if (typeof notificationText == 'object') {
        const notificationMessage = notificationText.props

        if (notificationMessage && notificationMessage.id && notificationMessage.defaultMessage) {
          notificationText = formatMessage(notificationText.props, notificationText.props.values)
        }
      }

      if (uniqueNotifications[notificationText]) {
        duplicates.push(notification.get('idNotification'))
      }

      uniqueNotifications[notificationText] = true
    })

    return duplicates
  }

  /**
   * Reander notification
   * @return {Array.<ReactElement>}
   */
  renderNotifications() {
    const {
      notifications,
      removeNotification,
      deferNotificationRemoval,
    } = this.props

    return notifications.map(notification => {
      const key = notification.get('idNotification')

      return (
        <div className="notification" key={key}>
          <Alert
            idNotification={key}
            baseClassName={bem('content')}
            className="alert-dismissable"
            buttonClassName={bem('close')}
            text={notification.get('text')}
            deferDismiss={deferNotificationRemoval}
            onDismiss={bindFunction(removeNotification, this, key)}
            type={notification.get('type')}
            dismissAfter={notification.get('dismissAfter')}
            showClose
          />
        </div>
      )
    }).toArray()
  }

  /**
   * Container render
   *
   * @return {ReactElement}
   */
  render() {
    return (
      <div id="notifications">
        {this.renderNotifications()}
      </div>
    )
  }

}

const mapDispatchToProps = {
  removeNotification,
  removeNotifications,
  deferNotificationRemoval,
}

export default decorate(
  connect(notificationsSelector, mapDispatchToProps),
  injectIntl,
)(Notifications)
