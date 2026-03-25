import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  injectLocale,
  localeUtilsPropTypes,
} from '@leveris/platform-i18n'

import MoneyCore from './MoneyCore'

/**
 * Connected select input component
 */
class Money extends Component {

  static propTypes = {
    localeUtils: localeUtilsPropTypes.isRequired,
    currencyCode: PropTypes.string,
    fixedDecimal: PropTypes.bool,
    fractionSize: PropTypes.number,
  }

  static defaultProps = {
    currencyCode: undefined,
    fractionSize: 2,
    fixedDecimal: false,
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      localeUtils,
      currencyCode,
      formProps: {
        dirty,
        value,
        ...formProps
      } = {},
      fixedDecimal,
      fractionSize,
      ...props
    } = this.props

    const updatedValue = fixedDecimal
      ? dirty
        ? value
        : Number(value).toFixed(fractionSize)
      : value

    return (
      <MoneyCore
        formProps={{
          value: updatedValue,
          dirty,
          ...formProps,
        }}
        fractionSize={fractionSize}
        {...props}
        decimalPoint={localeUtils.getDecimalPoint()}
        symbol={localeUtils.getCurrencySymbol(currencyCode)}
      />
    )
  }
}

const injectedComponent = injectLocale(Money)
injectedComponent.MODIFIER = MoneyCore.MODIFIER
injectedComponent.WIDTH_MODIFIER = MoneyCore.WIDTH_MODIFIER

export default injectedComponent
