import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'
import Widget from '@leveris/library-widget'

const BLOCK_NAME = 'ldb-lib-modal-widget'

const MODAL_WIDTH_MODIFIER = {
  S: 'width-small',
  M: 'width-medium',
  L: 'width-large',
  XL: 'width-xlarge',
}
const MODAL_WIDGET_MODIFIERS = Object.values(MODAL_WIDTH_MODIFIER)

/**
 * Modal Widget
 */
export class ModalWidget  extends Component {
  static MODAL_WIDTH_MODIFIER = MODAL_WIDTH_MODIFIER

  static propTypes = {
    modifiers: PropTypes.array,
  }

  static defaultProps = {
    modifiers: undefined,
  }

  /**
   * renders
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      modifiers,
      ...props
    } = this.props

    const modalWidgetModifiers = modifiers && modifiers.filter(
      modifier => MODAL_WIDGET_MODIFIERS.includes(modifier)
    )
    const widgetModifiers = modifiers && modifiers.filter(
      modifier => !MODAL_WIDGET_MODIFIERS.includes(modifier)
    )

    const widgetClasses = composeClassName(
      BLOCK_NAME,
      className,
      composeModifiersClassName(BLOCK_NAME, modalWidgetModifiers),
    )

    return (
      <Widget
        className={widgetClasses}
        modifiers={widgetModifiers}
        {...props}
      />
    )
  }
}

ModalWidget.HEIGHT_MODIFIER = Widget.HEIGHT_MODIFIER
ModalWidget.WITH_FOOTER_BUTTONS_MODIFIER = Widget.WITH_FOOTER_BUTTONS_MODIFIER
ModalWidget.SCROLLABLE = Widget.SCROLLABLE
ModalWidget.MODIFIERS = Widget.MODIFIERS

export default ModalWidget
