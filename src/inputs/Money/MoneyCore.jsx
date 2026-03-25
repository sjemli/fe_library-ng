import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { WIDTH_MODIFIER, MODIFIER } from '@leveris/library-common/constants/input'

import Number from '@leveris/library-number'

import { setLocalId } from '@leveris/library-utils/inputUtils'

/**
 * Money input component
 *
 * Other properties for use:
 * @see {BaseInput}
 *
 * @property {String} inputName
 * @property {String} symbol Currency symbol name, one of (GBP, USD, EUR)
 * @property {Number} fractionSize number of allowed digits after the decimal point
 * @property {ReactNode} ReactNode
 *
 * @module
 */
export class Money extends Component {
  static MODIFIER = MODIFIER
  static WIDTH_MODIFIER = WIDTH_MODIFIER

  static propTypes = {
    inputName: PropTypes.string.isRequired,
    formProps: PropTypes.object,
    symbol: PropTypes.string,
    fractionSize: PropTypes.number,
    decimalPoint: PropTypes.string,
  }

  static defaultProps = {
    formProps: {},
    symbol: undefined,
    fractionSize: 2,
    decimalPoint: ',',
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)
    setLocalId(this)
  }

  /**
   * Renders Money input
   * @returns {ReactElement}
   */
  render() {
    const {
      symbol,
      ...props
    } = this.props

    return (
      <Number
        {...props}
        symbol={symbol}
        positiveOnly
      />
    )
  }

}

export default Money
