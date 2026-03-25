import React, { Component } from 'react'
import PropTypes from 'prop-types'

import Widget from '@leveris/library-widget'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import ColoredWidgetContent from './ColoredWidgetContent'
import { COLORS } from './constants'

const BLOCK_NAME = 'lib-colored-widget'
const bem = createBem(BLOCK_NAME)

/**
 * Colored widget
 */
export class ColoredWidget extends Component {

  static propTypes = {
    modifiers: PropTypes.arrayOf(PropTypes.string),
    backgroundColor: PropTypes.oneOf(Object.values(COLORS)),
    topContent: PropTypes.node,
    emptyContent: PropTypes.node,
  }

  static defaultProps = {
    modifiers: [],
    emptyContent: undefined,
    topContent: undefined,
    backgroundColor: COLORS.GREY,
  }

  static COLORS = COLORS

  /**
   * Render widget
   * @returns {ReactElement}
   */
  render() {
    const {
      modifiers,
      backgroundColor,
      topContent,
      emptyContent,
      className,
      children,
      ...props
    } = this.props

    return (
      <Widget
        className={composeClassName(bem('', backgroundColor), className)}
        modifiers={[
          Widget.WIDTH_MODIFIER[3],
          Widget.MODIFIERS.NO_PADDING,
          ...modifiers,
        ]}
        withHeadingBackground
        hideBorderLine={!emptyContent}
        {...props}
      >
        <ColoredWidgetContent
          topContent={topContent}
          emptyContent={emptyContent}
        >
          {children}
        </ColoredWidgetContent>
      </Widget>
    )
  }
}

export default ColoredWidget
