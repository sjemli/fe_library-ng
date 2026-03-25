import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Iterable } from 'immutable'

import FormattedIBAN from '@leveris/library-formatted-iban'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import { isDefined, isEmptyString } from '@leveris/library-utils/common'

const bem = createBem('lib-formatted-account-number')

import {
  ACCOUNT_NUMBER_PROP_NAMES,
  ACCOUNT_NUMBER_TYPES,
} from './constants'
import { accountNumberPropType } from './propTypes'

const CONFIG = {
  [ACCOUNT_NUMBER_TYPES.IBAN]: FormattedIBAN,
}

/**
 * Component to format the account number according to account number type
 */
export class FormattedAccountNumber extends Component {

  static propTypes = {
    value: accountNumberPropType.isRequired,
    className: PropTypes.string,
    showBankCode: PropTypes.bool,
  }

  static defaultProps = {
    className: undefined,
    showBankCode: false,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      value,
      className,
      showBankCode: showBankCodeProp,
    } = this.props

    if (Iterable.isIterable(value) === false) {
      return false
    }

    const formatCode = value.get(ACCOUNT_NUMBER_PROP_NAMES.FORMAT_CODE)
    const accountNumber = value.get(ACCOUNT_NUMBER_PROP_NAMES.ACCOUNT_NUMBER)
    const bankCode = value.get(ACCOUNT_NUMBER_PROP_NAMES.BANK_CODE)

    const classes = composeClassName(bem(), className)
    const showBankCode = showBankCodeProp && isEmptyString(bankCode) === false
    const FormatterComponent = CONFIG[formatCode]

    if (isDefined(FormatterComponent)) {
      return (
        <span className={classes}>
          <FormatterComponent
            value={accountNumber}
          />
          {showBankCode && (
            <span className={bem('bank-code')}>{` (${bankCode})`}</span>
          )}
        </span>
      )
    }

    return (
      <span className={classes}>
        {accountNumber}
        {showBankCode && <span className={bem('bank-code')}>{` (${bankCode})`}</span>}
      </span>
    )
  }
}

export default FormattedAccountNumber
