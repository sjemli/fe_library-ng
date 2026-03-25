import React, { Component } from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'
import PropTypes from 'prop-types'
import { Iterable } from 'immutable'

import { isUndefined, isEmptyString } from '@leveris/library-utils/common'

import { FormattedAccountNumber } from './FormattedAccountNumber'
import { accountNumberPropType } from './propTypes'
import { ACCOUNT_NUMBER_TYPES, ACCOUNT_NUMBER_PROP_NAMES } from './constants'

/**
 * Component to first account number from list of account number
 */
export class FormattedAccountNumberList extends Component {

  static propTypes = {
    value: ImmutablePropTypes.listOf(accountNumberPropType).isRequired,
    className: PropTypes.string,
    showBankCode: PropTypes.bool,
    preferedType: PropTypes.oneOf(Object.values(ACCOUNT_NUMBER_TYPES)),
  }

  static defaultProps = {
    className: undefined,
    showBankCode: false,
    preferedType: undefined,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      value,
      className,
      showBankCode,
      preferedType,
    } = this.props

    if (isUndefined(value) || !Iterable.isIterable(value) || value.size === 0) {
      return false
    }

    const accountNumber = isEmptyString(preferedType)
      ? value.first()
      : value.find(
        an => an.get(ACCOUNT_NUMBER_PROP_NAMES.FORMAT_CODE) === preferedType,
        undefined,
        value.first(),
      )

    return (
      <FormattedAccountNumber
        value={accountNumber}
        className={className}
        showBankCode={showBankCode}
      />
    )
  }
}

export default FormattedAccountNumberList
