/* eslint-disable react/no-multi-comp */
import React from 'react'
import { Link } from '@leveris/platform-router'
import { isDefined } from '@leveris/library-utils/common'
import commonMessages from '@leveris/library-common/messages/common'
import { reportError, ERROR_CATEGORY } from '@leveris/library-utils/errors'

import FormattedDate from '@leveris/library-formatted-date'
import FormattedPAN from '@leveris/library-formatted-pan'
import FormattedCurrency from '@leveris/library-formatted-currency'
import FormattedMoneyModel from '@leveris/library-formatted-money-model'
import FormattedMessage from '@leveris/library-formatted-message'
import ConnectedField from '@leveris/library-connected-field'
import Percentage from '@leveris/library-formatted-percentage'
import Status from '@leveris/library-status'
import Email from '@leveris/library-formatted-email'

/**
 * Formatter for date
 * @param {*} value
 * @param {Immutable.Map} [item]
 * @param {Object} [props]
 * @returns {ReactElement}
 */
export const date = (value, item, props) => <FormattedDate value={value} {...props} />

/**
 * Formatter for date and time
 * @param {*} value
 * @param {Immutable.Map} [item]
 * @param {Object} [props]
 * @returns {ReactElement}
 */
export const dateTime = (value, item, props) => date(value, item, { time: true, ...props })

/**
 * Formatter for PAN
 * @param {*} value
 * @returns {ReactElement}
 */
export const pan = value => <FormattedPAN value={value} />

/**
 * Formatter for Link
 * @param {*} value
 * @param {Immutable.Map} item - item with data
 * @param {string} path - link to path
 * @param {Array.<string>} idItemPath - immutable path in item of id value
 * @param {string} idKey - key name of the id parameter in the path
 * @returns {ReactElement}
 */
export const link = (value, item, path, idItemPath, idKey) => {
  if (!item) {
    return false
  }

  const id = item.getIn(idItemPath)

  if (!id) {
    return value
  }

  return (
    <Link
      to={path}
      params={{
        [idKey]: id,
      }}
    >
      {value}
    </Link>
  )
}

/**
 * Formatter for Currency
 * @param {*} value
 * @param {Immutable.Map} item - item with data
 * @param {string} path - path for currency in item
 * @param {Array.<string>} modifiers
 * @param {boolean} [split=false]
 * @returns {ReactElement}
 */
export const currency = (value, item, path, modifiers, split = false) => {
  if (!item) {
    return false
  }

  return (
    <FormattedCurrency
      value={value}
      currency={item.getIn(path)}
      modifiers={modifiers}
      splitToElements={split}
    />
  )
}

/**
 * Formatter for Money model
 * @param {Immutable.Map} value
 * @returns {ReactElement}
 */
export const money = value => (value && <FormattedMoneyModel value={value} />)

/**
 * Format form field
 * @param {*} value
 * @param {Immutable.Map} item - item with data
 * @param {string} name - field name
 * @param {ReactElement} component - field component
 * @param {Object} props - additional props for field
 * @param {*} id - row id
 * @returns {ReactElement}
 */
export const formField = (value, item, name, component, props = {}, id) => {
  if (!item) {
    return false
  }

  if (typeof component === 'string') {
    reportError(
      ERROR_CATEGORY.FORM,
      `Use component instead of fieldType '${component}'`
    )
  }

  return (
    <ConnectedField
      {...props}
      initialValue={value}
      inputName={isDefined(id) ? `${name}_${id}` : name}
      inputComponent={component}
    />
  )
}

/**
 * Formatter for percentage
 * @param {*} value
 * @param {Immutable.Map} item - item with data
 * @param {Object} [props]
 * @returns {ReactElement}
 */
export const percentage = (value, item, props) => <Percentage amount={value} {...props} />

/**
 * Formatter for status
 * @param {*} value
 * @param {Immutable.Map} item - item with data
 * @param {Object} [props]
 * @returns {ReactElement}
 */
export const status = (value, item, props) => <Status status={value} {...props} />

/**
 * Formatter for boolean value (yes/no)
 * @param {boolean} item
 * @return {ReactElement}
 */
export const boolean = item => {
  return item
    ? <FormattedMessage className= {'lib-formatted-boolean'} {...commonMessages.yes} />
    : <FormattedMessage className= {'lib-formatted-boolean'} {...commonMessages.no} />
}

/**
 * Formatter for email
 * @param {*} value
 * @param {Immutable.Map} [item]
 * @param {Object} [props]
 * @returns {ReactElement}
 */
export const email = (value, item, props) => <Email value={value} {...props} />
