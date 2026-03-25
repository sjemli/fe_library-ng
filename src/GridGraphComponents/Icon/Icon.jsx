import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import {
  composeClassName,
} from '@leveris/library-utils/components'

import Label from '@leveris/library-grid-graph-label'

import { RECTANGLE_SIZE } from './constants'

const bem = createBem('lib-grid-graph-icon')

const ICON_SIZES = {
  S: 24,
  M: 32,
  L: 40,
}

const ICON_TYPE = {
  TEXT: 'text',
  IMAGE: 'image',
}

// @TODO: Possibly share icons with generic Icon component?

/**
 * Graph icon component
 */
export class Icon extends Component {

  static propTypes = {
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
    cellSize: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    type: PropTypes.string,
    offsetX: PropTypes.number,
    offsetY: PropTypes.number,
    iconSize: PropTypes.number,
    radius: PropTypes.number,
    label: PropTypes.node,
    onClick: PropTypes.func,
    rectClassName: PropTypes.string,
    contentClassName: PropTypes.string,
  }

  static defaultProps = {
    offsetX: 0,
    offsetY: 0,
    iconSize: ICON_SIZES.M,
    radius: 5,
    type: ICON_TYPE.IMAGE,
    label: undefined,
    onClick: undefined,
    contentClassName: undefined,
    rectClassName: undefined,
  }

  static ICON_SIZES = ICON_SIZES
  static ICON_TYPE = ICON_TYPE

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleClick = bindFunction(this.handleClick, this)
  }

  /**
   * Handle click
   * @param {SyntheticEvent} e
   */
  handleClick(e) {
    e.preventDefault()

    const { onClick } = this.props

    if (isFunction(onClick)) {
      onClick()
    }
  }

  /**
   * Renders content of the icon
   * @param {Number} imageX
   * @param {Number} imageY
   * @returns {ReactElement}
   */
  renderContent(imageX, imageY) {
    const {
      image,
      iconSize,
      type,
      contentClassName,
    } = this.props

    if (type === ICON_TYPE.IMAGE) {
      return (
        <image
          xlinkHref={image}
          x={imageX}
          y={imageY}
          width={iconSize}
          height={iconSize}
          className={composeClassName(
            bem('image'),
            contentClassName,
          )}
        />
      )
    }

    if (type === ICON_TYPE.TEXT) {
      return (
        <text
          x={imageX + iconSize / 2}
          y={imageY + iconSize / 2}
          width={iconSize}
          height={iconSize}
          className={composeClassName(
            bem('text'),
            contentClassName,
          )}
        >
          {image}
        </text>
      )
    }
  }

  /**
   * Renders main svg components
   * @returns {ReactElement}
   */
  renderMain() {
    const {
      x,
      y,
      cellSize,
      offsetX,
      offsetY,
      iconSize,
      radius,
      label,
      rectClassName,
    } = this.props

    const cornerX = x * cellSize + offsetX
    const cornerY = y * cellSize + offsetY

    const rectX = cornerX + (cellSize - RECTANGLE_SIZE) / 2
    const rectY = cornerY

    const rectImageDiff = (RECTANGLE_SIZE - iconSize) / 2

    const imageX = rectX + rectImageDiff
    const imageY = rectY + rectImageDiff

    const labelX = cornerX
    const labelY = rectY + RECTANGLE_SIZE + 8

    return (
      <Fragment>
        <rect
          x={rectX}
          y={rectY}
          width={RECTANGLE_SIZE}
          height={RECTANGLE_SIZE}
          rx={radius}
          className={composeClassName(
            bem('rect'),
            rectClassName,
          )}
        />
        {this.renderContent(imageX, imageY)}
        {label && (
          <Label
            x={labelX}
            y={labelY}
            className={bem('label')}
            width={cellSize}
            height={cellSize - (labelY - rectY)}
          >
            {label}
          </Label>
        )}
      </Fragment>
    )
  }

  /**
   * Render icon
   * @returns {ReactElement}
   */
  render() {
    const {
      onClick,
    } = this.props

    return onClick
      ? (
        <a
          href="#"
          onClick={this.handleClick}
        >
          {this.renderMain()}
        </a>
      )
      : this.renderMain()
  }
}

export default Icon
