import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'

import FormattedValueUnit from '@leveris/library-formatted-value-unit'
import { EMPTY_VALUE } from '@leveris/library-common/constants/general'
import { isNumber } from '@leveris/library-utils/math'
import { composeClassName } from '@leveris/library-utils/components'

const DEFAULT_DECIMAL = 2

/**
 * Renders localised percentage with configured number of decimals
 *
 * @param {string|number} amount - number to be formated as percents
 * @param {string|number} [decimals=2] - number of decimals to show
 * @param {boolean} [fixedDecimals=false] - should the number of decimals be fixed
 * @param {string|React.element} [emptyValue] - empty message
 * @param {string} [tagName=span]
 * @param {boolean} [splitToElements=true] - should the value be split into several elements
 * @param {boolean} [significantDecimal=true]
 * @param {Array} [modifiers]
 *
 * @module
 */
export class Percentage extends PureComponent {

  static SIZE_MODIFIERS = FormattedValueUnit.SIZE_MODIFIERS

  static propTypes = {
    tagName: PropTypes.string,
    emptyValue: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.element,
    ]),
    amount: PropTypes.oneOfType([
      PropTypes.number,
      PropTypes.string,
    ]),
    decimals: PropTypes.oneOfType([
      PropTypes.number,
      PropTypes.string,
    ]),
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.arrayOf(PropTypes.oneOf(Object.values(FormattedValueUnit.SIZE_MODIFIERS))),
    ]),
    fixedDecimals: PropTypes.bool,
    splitToElements: PropTypes.bool,
    significantDecimal: PropTypes.bool,
  }

  static defaultProps = {
    emptyValue: EMPTY_VALUE,
    tagName: 'span',
    fixedDecimals: true,
    decimals: DEFAULT_DECIMAL,
    splitToElements: false,
    significantDecimal: true,
    amount: undefined,
    modifiers: '',
  }

  /**
   * On the contrary
   *
   * @returns {ReactElement}
   **/
  render() {
    const {
      amount,
      decimals,
      fixedDecimals,
      emptyValue,
      className,
      tagName: Tag,
      intl: { formatNumber },
      splitToElements,
      modifiers,
      significantDecimal,
    } = this.props

    const classes = composeClassName('lib-percentage', className)

    if (isNumber(amount)) {
      const value = parseFloat(amount) / 100

      let decimalDigits = parseInt(decimals, 10)

      decimalDigits = isNumber(decimalDigits)
        ? decimalDigits
        : DEFAULT_DECIMAL

      const attrs = {
        style: 'percent',
        value,
        maximumFractionDigits: decimalDigits,
      }

      if (fixedDecimals) {
        attrs['minimumFractionDigits'] = decimalDigits
      }

      const formatted = formatNumber(value, attrs)

      if (splitToElements) {
        const symbolIndex = formatted.indexOf('%')
        const formattedArr = formatted.split('%')
        const symbolFirst = symbolIndex === 0

        return (
          <FormattedValueUnit
            tagName={Tag}
            className={classes}
            value={formattedArr[symbolIndex === 0 ? 1 : 0]}
            units="%"
            unitsFirst={symbolFirst}
            modifiers={modifiers}
            significantDecimal={significantDecimal}
          />
        )
      } else {
        return <Tag className={classes}>{formatted}</Tag>
      }
    } else {
      // if the value is not a valid number, display emptyValue
      return (typeof emptyValue === 'string')
        ? <Tag className={classes}>{emptyValue}</Tag>
        : emptyValue
    }
  }

}

const IntlWrappedComponent = injectIntl(Percentage)

IntlWrappedComponent.SIZE_MODIFIERS = Percentage.SIZE_MODIFIERS

export default IntlWrappedComponent
