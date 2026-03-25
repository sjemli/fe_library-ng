import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'
import ImmutablePropTypes from 'react-immutable-proptypes'

import FormattedValueUnit from '@leveris/library-formatted-value-unit'
import { isDefined } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import { floor } from '@leveris/library-utils/math'

const BLOCK_NAME = 'lib-formatted-currency'

/**
 * Element for formating currencies.
 * When both amount and currency code are provided, format it properly with
 * react-intl. Otherwise, just display span with amount
 *
 * @property {string} tagName
 * @property {number} value - amount
 * @property {string} currency - currency code
 * @property {list.<{code: string, value: number}>} listOfCurrencies
 * @property {bool} hideFractions - whether to render value without fractions
 *
 * @module
 */
export class FormattedCurrency extends PureComponent {

  static SIZE_MODIFIERS = FormattedValueUnit.SIZE_MODIFIERS
  static MODIFIERS = FormattedValueUnit.MODIFIERS

  static propTypes = {
    tagName: PropTypes.string,
    value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    currency: PropTypes.string.isRequired,
    listOfCurrencies: ImmutablePropTypes.map,
    hideFractions: PropTypes.bool,
    splitToElements: PropTypes.bool,
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
  }

  static defaultProps = {
    hideFractions: false,
    tagName: 'span',
    splitToElements: false,
    listOfCurrencies: undefined,
    modifiers: '',
  }

  /**
   * Get options for FormattedNumber, number of fraction digits from props
   * listOfCurrencies or set to 0 if hideFractions property is set to true
   *
   * @return {Object} intl properties
   */
  getOptions() {
    const {
      currency,
      hideFractions,
      listOfCurrencies,
    } = this.props

    var attr = {
      style: 'currency',
      minimumFractionDigits: 2,
      currency,
    }

    if (hideFractions) {
      attr['minimumFractionDigits'] = 0
      attr['maximumFractionDigits'] = 0
    } else if (isDefined(listOfCurrencies)) {
      const minimumFractionDigits = (listOfCurrencies.get(currency) || {}).value
      if (isDefined(minimumFractionDigits)) {
        attr['minimumFractionDigits'] = minimumFractionDigits
      }
    }

    return attr
  }

  /**
   * Parse formatted value and split it to multiple html elements
   * - whole number, decimals and currency symbol
   *
   * Note:
   * This covers all the locales and currencies
   * where currency symbol comes at the beginning or at the end
   * and that use Hindu-Arabic numerals (0-9)
   * and that use [.,' ] for fraction and thousand separators.
   *
   * That means all of the major locales should be covered
   * except Chinese and Japanese.
   *
   * @param {string} value
   * @param {boolean} hideFractions
   * @param {string} className
   * @param {string} tagName
   *
   * @return {ReactNode}
   */
  splitToElements(value, hideFractions, className, tagName) {
    const modifiers = this.props.modifiers

    // if currency is at the beggining of string,
    // split to minus sign (optional), currency and value
    const prefixCurrencyRegex = /^([\-\s]*)([^0-9,\.\-]+)([0-9,\.\s\-]+)$/

    // if currency is at the end of string,
    // split to minus sign (optional), value (cannot end with space) and currency
    const postfixCurrencyRegex = /^([\-\s]*)([0-9,\.\s]+?)(\s*[^0-9,\.\-]+)$/

    var currencyFirst = true
    var valueArray = value.match(prefixCurrencyRegex)
    if (!valueArray) {
      valueArray = value.match(postfixCurrencyRegex)
      currencyFirst = false
    }

    if (!valueArray) {
      return value
    }

    const currencyString = currencyFirst
      ? valueArray[2]
      : valueArray[3]
    var valueString = currencyFirst
      ? valueArray[3]
      : valueArray[2]
    const minusString = valueArray[1]

    // if decimals are not hidden, separate them from the whole number value

    return (
      <FormattedValueUnit
        tagName={tagName}
        className={className}
        units={currencyString}
        unitsFirst={currencyFirst}
        minusString={minusString}
        value={valueString}
        modifiers={modifiers}
      />
    )
  }

  /**
   * Parse currency number and put it to renderable output
   *
   * @param {string} currency
   * @param {boolean} hideFractions
   * @return {ReactNode}
   */
  renderParsedCurrency(currency, hideFractions) {
    const {
      tagName: Tag,
      className,
      splitToElements,
    } = this.props

    if (splitToElements) {
      return this.splitToElements(currency, hideFractions, className, Tag)
    } else {
      const classes = composeClassName(BLOCK_NAME, className)
      return <Tag className={classes}>{currency}</Tag>
    }
  }

  /**
   * Component render
   *
   * @return {ReactElement}
   */
  render() {
    const {
      value,
      hideFractions,
      intl: { formatNumber },
    } = this.props
    const options = this.getOptions()
    const flooredValue = floor(value, options.minimumFractionDigits)
    const formatedCurrency = formatNumber(flooredValue, options)

    return this.renderParsedCurrency(formatedCurrency, hideFractions)
  }
}

const IntlWrappedComponent = injectIntl(FormattedCurrency)

// inject intl doesn't copy static properties
IntlWrappedComponent.SIZE_MODIFIERS = FormattedCurrency.SIZE_MODIFIERS
IntlWrappedComponent.MODIFIERS = FormattedCurrency.MODIFIERS

export default IntlWrappedComponent
