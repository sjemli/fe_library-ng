import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Map, Iterable } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import FormattedCurrency from '@leveris/library-formatted-currency'

export const MONEY_PROP_NAMES = {
  AMOUNT: 'amount',
  CURRENCY_CODE: 'currencyCode',
}

/**
 * Money model prop types
 */
export const MoneyPropTypes = PropTypes.oneOfType([
  PropTypes.shape({
    [MONEY_PROP_NAMES.AMOUNT]: PropTypes.number,
    [MONEY_PROP_NAMES.CURRENCY_CODE]: PropTypes.string,
  }),
  ImmutablePropTypes.mapContains({
    [MONEY_PROP_NAMES.AMOUNT]: PropTypes.number,
    [MONEY_PROP_NAMES.CURRENCY_CODE]: PropTypes.string,
  }),
])


/**
 * Wrap FormattedCurrency commponent and use MW money model
 */
export class FormattedMoneyModel extends Component {

  static SIZE_MODIFIERS = FormattedCurrency.SIZE_MODIFIERS
  static MODIFIERS = FormattedCurrency.MODIFIERS

  static propTypes = {
    value: MoneyPropTypes.isRequired,
    defaultAmount: PropTypes.number,
    defaultCurrencyCode: PropTypes.string,
  }

  static defaultProps = {
    value: Map(),
    defaultAmount: 0,
    defaultCurrencyCode: '',
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      value,
      defaultAmount,
      defaultCurrencyCode,
      ...props
    } = this.props
    let immutableValue = value

    if (Iterable.isIterable(immutableValue) === false) {
      immutableValue = Map(immutableValue)
    }

    return (
      <FormattedCurrency
        {...props}
        value={immutableValue.get(MONEY_PROP_NAMES.AMOUNT, defaultAmount)}
        currency={immutableValue.get(MONEY_PROP_NAMES.CURRENCY_CODE, defaultCurrencyCode)}
      />
    )
  }
}

export default FormattedMoneyModel
