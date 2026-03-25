import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'

import {
  composeClassName,
} from '@leveris/library-utils/components'
import {
  bem,
} from '@leveris/library-utils/bem'

import {
  SIZE_MODIFIERS,
  MODIFIERS,
} from '@leveris/library-formatted-text'

const BLOCK_NAME = 'lib-formatted-value-unit'

// find fractions with fraction delimiter (used only if !hideFractions)
const VALUE_REGEXP = /^(\-)?\s*([0-9\,\.\s]+)([,\.][0-9]+)$/

/**
 * Element for formating currencies.
 * When both amount and currency code are provided, format it properly with
 * react-intl. Otherwise, just display span with amount
 *
 * @property {string} tagName
 * @property {number} value - amount
 * @property {bool} hideFractions - whether to render value without fractions
 *
 * @module
 */
export class FormattedValueUnit extends Component {

  static SIZE_MODIFIERS = SIZE_MODIFIERS
  static MODIFIERS = MODIFIERS

  static propTypes = {
    tagName: PropTypes.string,
    value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    units: PropTypes.node.isRequired,
    minusString: PropTypes.string,
    unitsFirst: PropTypes.bool,
    hideFractions: PropTypes.bool,
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
    significantDecimal: PropTypes.bool,
  }

  static defaultProps = {
    hideFractions: false,
    tagName: 'span',
    significantDecimal: false,
    minusString: undefined,
    unitsFirst: false,
    modifiers: '',
  }

  /**
   * Render value unit component
   * @returns {ReactElement}
   */
  render() {
    const {
      tagName: Tag,
      className,
      value,
      units,
      unitsFirst,
      hideFractions,
      minusString,
      modifiers,
      significantDecimal,
    } = this.props

    const bemClasses = bem(
      BLOCK_NAME,
      null,
      modifiers,
    )

    const classes = composeClassName(
      bemClasses,
      className,
    )

    let valueMinusString
    let valueDecimalsString
    let valueString = `${value}`

    const valueMatch = `${value}`.match(VALUE_REGEXP)

    if (valueMatch) {
      valueMinusString = valueMatch[1]
      valueString = valueMatch[2]
      valueDecimalsString = valueMatch[3]
    }

    const isNotZeroValue = parseFloat(value) !== 0

    // do not show minus sign before zero
    // browsers are bad in counting (-1 * 0 = -0)
    if (minusString && isNotZeroValue) {
      valueMinusString = minusString
    }

    const decimalClasses = composeClassName(
      `${BLOCK_NAME}__decimal`,
      significantDecimal && `${BLOCK_NAME}__decimal_significant`
    )

    return (
      <Tag className={classes}>
        <span className={`${BLOCK_NAME}__minus`}>{valueMinusString}</span>

        {unitsFirst &&
          <span className={`${BLOCK_NAME}__symbol`}>{units}</span>
        }

        <span className={`${BLOCK_NAME}__integer`}>{valueString}</span>

        {!hideFractions &&
          <span className={decimalClasses}>{valueDecimalsString}</span>
        }

        {!unitsFirst &&
          <span className={`${BLOCK_NAME}__symbol`}>{units}</span>
        }
      </Tag>
    )
  }

}

const IntlWrappedComponent = injectIntl(FormattedValueUnit)

// inject intl doesn't copy static properties
IntlWrappedComponent.SIZE_MODIFIERS = SIZE_MODIFIERS
IntlWrappedComponent.MODIFIERS = MODIFIERS

export default IntlWrappedComponent
