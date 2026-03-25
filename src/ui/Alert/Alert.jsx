import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { Map } from 'immutable'

import Icon from '@leveris/library-icon'
import { isFunction, isUndefined, isDefined } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import {
  ALERT_TYPES,
} from './constants'

const BLOCK_NAME = 'alert'

const bem = createBem(BLOCK_NAME)

/**
 * Element for showing single notification
 * Notification can contain close icon or action buttons
 * In case notification contains both, only action buttons are shown
 */
export class Alert extends PureComponent {

  static ALERT_TYPES = ALERT_TYPES

  static propTypes = {
    type: PropTypes.oneOf(Map(ALERT_TYPES).toArray()),
    onDismiss: PropTypes.func,
    dismissAfter: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    deferDismiss: PropTypes.func,
    text: PropTypes.node,
    idNotification: PropTypes.string,
    showClose: PropTypes.bool,
    buttonClassName: PropTypes.string,
    className: PropTypes.string,
    baseClassName: PropTypes.string,
    actionButtons: PropTypes.node,
    title: PropTypes.node,
    titleClassName: PropTypes.string,
  }

  static defaultProps = {
    type: ALERT_TYPES.SUCCESS,
    onDismiss: () => {},
    dismissAfter: 5000,
    deferDismiss: undefined,
    text: '',
    idNotification: '',
    showClose: false,
    buttonClassName: '',
    className: '',
    baseClassName: '',
    actionButtons: undefined,
    title: undefined,
    titleClassName: '',
  }

  /**
   * After component did mount registred deferDismiss
   */
  componentDidMount() {
    const {
      showClose,
      actionButtons,
    } = this.props

    if (showClose && isUndefined(actionButtons)) {
      const {
        deferDismiss,
        idNotification,
        type,
        dismissAfter,
      } = this.props

      if (isFunction(deferDismiss)) {
        deferDismiss(idNotification, type, dismissAfter)
      }
    }
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      onDismiss,
      type,
      text,
      children,
      className,
      buttonClassName,
      baseClassName,
      showClose,
      actionButtons,
      title,
      titleClassName,
    } = this.props

    const contentClasses = composeClassName(
      bem('content'),
      className,
    )

    const buttonClasses = composeClassName(
      bem('close'),
      buttonClassName,
    )

    const baseClasses = composeClassName(
      bem(undefined, type),
      baseClassName,
    )

    const titleClasses = composeClassName(
      bem('title'),
      titleClassName,
    )

    return (
      <div className={baseClasses}>
        {showClose && isUndefined(actionButtons) &&
          <Icon
            modifiers={[
              Icon.MODIFIERS.BUTTON,
            ]}
            className={buttonClasses}
            onClick={onDismiss}
            aria-label="Dismiss"
            icon={Icon.ICONS.CLOSE_BLACK}
          />
        }
        <div className={contentClasses}>
          <div className={bem('content-wrapper')}>
            {isDefined(title) && (
              <strong className={titleClasses}>
                {title}
              </strong>
            )}
            {text}
            {children}
          </div>
          {isDefined(actionButtons) && actionButtons}
        </div>
      </div>
    )
  }

}

export default Alert
