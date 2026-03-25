import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import moment from 'moment-timezone'

import { isDefined } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import { bem } from '@leveris/library-utils/bem'

import {
  FORMATTED_DATE_DEFAULT_TIME_FORMAT,
  FORMATTED_DATE_DEFAULT_DATE_FORMAT,
} from '@leveris/library-common/constants/components'
import { SERVER_DATE_FORMAT } from '@leveris/library-common/constants/general'

import { SIZE_MODIFIERS } from '@leveris/library-formatted-text'

const BLOCK_NAME = 'lib-formatted-date'

/**
 * Element for formating date and time.
 *
 * @property {string} tagName
 * @property {string} value - input date
 * @property {string} valueFormat - format of input date if different then ISO
 * @property {string} format - format
 * @property {string} dateFormat - format for time
 * @property {string} timeFormat - format for time
 * @property {boolean} time - show time
 * @property {boolean} date - show date
 * @property {string} tz - time zone
 * @property {boolean} relative - show relative date
 * @property {boolean} calendar - show calendar output
 * @property {Array.<string>} modifiers - modifiers
 *
 * @module
 */
export class FormattedDate extends PureComponent {

  static SIZE_MODIFIERS = SIZE_MODIFIERS

  static propTypes = {
    tagName: PropTypes.string,
    format: PropTypes.string,
    dateFormat: PropTypes.string,
    valueFormat: PropTypes.oneOfType([PropTypes.string, PropTypes.func, PropTypes.array]),
    timeFormat: PropTypes.string,
    tz: PropTypes.string,
    utc: PropTypes.bool,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    date: PropTypes.bool,
    time: PropTypes.bool,
    relative: PropTypes.bool,
    calendar: PropTypes.bool,
    isUpToDate: PropTypes.bool,
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
  }

  static defaultProps = {
    tagName: 'span',
    dateFormat: FORMATTED_DATE_DEFAULT_DATE_FORMAT,
    valueFormat: SERVER_DATE_FORMAT,
    date: true,
    time: false,
    relative: false,
    calendar: false,
    utc: false,
    isUpToDate: false,
    format: undefined,
    timeFormat: undefined,
    tz: undefined,
    value: undefined,
    modifiers: '',
  }

  /**
   * Returns formatting for date and time
   * @returns {string}
   */
  getDateTimeFormat() {
    const {
      format,
      dateFormat,
      timeFormat,
      time,
      date,
    } = this.props

    if (isDefined(format)) {
      return format
    }

    const showDateFormat = date && dateFormat
    const showTimeFormat = timeFormat || (time && FORMATTED_DATE_DEFAULT_TIME_FORMAT)

    if (showDateFormat && showTimeFormat) {
      return `${showDateFormat} ${showTimeFormat}`
    }

    if (showDateFormat) {
      return showDateFormat
    }

    if (showTimeFormat) {
      return showTimeFormat
    }

    return ''
  }

  /**
   * Renders tag with given content
   * @param {string} content
   * @returns {ReactElement}
   */
  renderTag(content) {
    const {
      tagName: Tag,
      className,
      modifiers,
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

    return (
      <Tag className={classes}>
        {content}
      </Tag>
    )
  }

  /**
   * Component render
   *
   * @return {ReactNode}
   */
  render() {
    const {
      relative,
      calendar,
      tz,
      utc,
      value,
      valueFormat,
      isUpToDate,
    } = this.props

    let momentDate = moment(value, valueFormat)

    if (!momentDate.isValid()) {
      return false
    }

    if (isUpToDate) {
      momentDate = momentDate.subtract(1, 'day')
    }

    if (tz) {
      momentDate.tz(tz)
    } else if (utc) {
      momentDate.tz('UTC')
    }

    if (relative) {
      return this.renderTag(momentDate.fromNow())
    }

    if (calendar) {
      return this.renderTag(momentDate.calendar())
    }

    return this.renderTag(momentDate.format(this.getDateTimeFormat()))
  }
}

export default FormattedDate
