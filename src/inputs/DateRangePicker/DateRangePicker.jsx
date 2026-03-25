import React, { Component } from 'react'
import PropTypes from 'prop-types'
import RCRangeCalendar from 'rc-calendar/lib/RangeCalendar'

import Button from '@leveris/library-button'
import DatePicker from '@leveris/library-date-picker'
import FormattedMessage from '@leveris/library-formatted-message'
import Range, { rangeFieldTypes } from '@leveris/library-range'
import { SERVER_DATE_TIME_FORMAT } from '@leveris/library-common/constants/general'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import { momentNow as now } from '@leveris/library-utils/time'

import messages from './messages'
import {
  getMomentFromFormValue,
  getFormValueFromMoment,
  getFormattedInputValue,
  getDateValueOnChange,
  getRangeFirstFormValueFromMoment,
  getRangeSecondFormValueFromMoment,
  getRangeSecondMomentFromFormValue,
} from './utils'
import {
  RANGE_DISPLAY_SEPARATOR,
} from './constants'

// This is for QAA tests
const BLOCK_NAME = 'lib-date-picker'
const RANGE_PERIOD = {
  TODAY: 'TODAY',
  WEEK: 'WEEK',
  MONTH: 'MONTH',
}

const bem = createBem(BLOCK_NAME)

/**
 * Date Range Picker Component
 *
 * @see http://momentjs.com/docs/#/parsing/string-format/
 * @see https://www.npmjs.com/package/rc-calendar
 * @see https://github.com/yiminghe/dom-align
 *
 * @example
 *
 * import {
 *   isDatesInRangeValid,
 *   isRangeEndGreaterOrEqualStart
 * } from '@leveris/library-date-range-picker/validators'
 *
 * <DateRangePicker
 *  inputName="picker"
 *  label="Date time picker"
 *  formOptions={{
 *    validationOptions: {
 *      required: true,
 *    },
 *    validators: [
 *      isDatesInRangeValid(),
 *      isRangeEndGreaterOrEqualStart()
 *    ]
 *  }}
 *  initialValue={{
 *    from: '2018-06-01',
 *    to: '2018-07-15',
 *  }}
 *  modifiers={[
 *    DatePicker.WIDTH_MODIFIER.L
 *  ]}
  />
 */
export class DateRangePicker extends Component {
  static WIDTH_MODIFIER = DatePicker.WIDTH_MODIFIER

  static propTypes = {
    getMomentFromFormValue: PropTypes.func,
    getFormValueFromMoment: PropTypes.func,
    getFormattedInputValue: PropTypes.func,
    getDateValueOnChange: PropTypes.func,
    getRangeFirstFormValueFromMoment: PropTypes.func,
    getRangeSecondFormValueFromMoment: PropTypes.func,
    getRangeSecondMomentFromFormValue: PropTypes.func,
    firstInputProps: PropTypes.object,
    secondInputProps: PropTypes.object,
    twoFields: PropTypes.bool,
    displayDateFormat: PropTypes.string,
    calendarProps: PropTypes.object,
  }

  static defaultProps = {
    getMomentFromFormValue,
    getFormValueFromMoment,
    getFormattedInputValue,
    getDateValueOnChange,
    getRangeFirstFormValueFromMoment,
    getRangeSecondFormValueFromMoment,
    getRangeSecondMomentFromFormValue,
    firstInputProps: {},
    secondInputProps: {},
    twoFields: false,
    displayDateFormat: undefined,
    calendarProps: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.renderCalendardFooter = bindFunction(this.renderCalendardFooter, this)
  }

  /**
   * Handle clicking on any of custom footer buttons
   *
   * @param {Function} handleRCDatePickerChange
   * @param {string} value
   */
  handleRangeFooterButtonClick(handleRCDatePickerChange, value) {
    const today = now()

    if (value === RANGE_PERIOD.TODAY) {
      handleRCDatePickerChange([today, today])
      return
    }

    if (value === RANGE_PERIOD.WEEK) {
      const week = today.clone().subtract(7, 'days')
      handleRCDatePickerChange([week, today])
      return
    }

    if (value === RANGE_PERIOD.MONTH) {
      const month = today.clone().subtract(1, 'months')
      handleRCDatePickerChange([month, today])
    }
  }

  /**
   * Render custom footer in range calendar
   * so we can have Week and Month buttons
   *
   * @param {Function} handleRCDatePickerChange
   * @returns {React.Component}
   */
  renderCalendardFooter(handleRCDatePickerChange) {
    return (
      <div
        className={bem('custom-range-buttons')}
      >
        <Button
          type="button"
          option={Button.BUTTON_OPTIONS.LINK}
          className={bem('button', 'today')}
          onClick={
            bindFunction(
              this.handleRangeFooterButtonClick,
              this,
              handleRCDatePickerChange,
              RANGE_PERIOD.TODAY,
            )
          }
        >
          <FormattedMessage {...messages.today} />
        </Button>
        <Button
          type="button"
          option={Button.BUTTON_OPTIONS.LINK}
          className={bem('button', 'week')}
          onClick={
            bindFunction(
              this.handleRangeFooterButtonClick,
              this,
              handleRCDatePickerChange,
              RANGE_PERIOD.WEEK
            )
          }
        >
          <FormattedMessage {...messages.week} />
        </Button>
        <Button
          type="button"
          option={Button.BUTTON_OPTIONS.LINK}
          className={bem('button', 'month')}
          onClick={
            bindFunction(
              this.handleRangeFooterButtonClick,
              this,
              handleRCDatePickerChange,
              RANGE_PERIOD.MONTH
            )
          }
        >
          <FormattedMessage {...messages.month} />
        </Button>
      </div>
    )
  }

  /**
   * Component renderer
   *
   * @returns {React.Component}
   */
  render() {
    const {
      twoFields,
      getRangeFirstFormValueFromMoment,
      getRangeSecondFormValueFromMoment,
      getRangeSecondMomentFromFormValue,
      getMomentFromFormValue,
      getFormValueFromMoment,
      getFormattedInputValue,
      getDateValueOnChange,
      displayDateFormat,
      firstInputProps: {
        groupClassName: firstGroupClassName,
        ...firstInputProps
      } = {},
      secondInputProps: {
        groupClassName: secondGroupClassName,
        ...secondInputProps
      } = {},
      calendarProps,
      ...props
    } = this.props

    if (twoFields) {
      const firstInputGroupClassName = composeClassName(
        bem('from'),
        firstGroupClassName,
      )
      const secondInputGroupClassName = composeClassName(
        bem('upTo'),
        secondGroupClassName,
      )

      return (
        <Range
          options={[
            {
              fieldType: rangeFieldTypes.datePicker,
              placeholder: '%F',
              getFormValueFromMoment: getRangeFirstFormValueFromMoment,
              outputDateFormat: SERVER_DATE_TIME_FORMAT,
              valueKey: 'from',
              groupClassName: firstInputGroupClassName,
              displayDateFormat,
              calendarProps,
              inputProps: firstInputProps,
            },
            {
              fieldType: rangeFieldTypes.datePicker,
              placeholder: '%F',
              getFormValueFromMoment: getRangeSecondFormValueFromMoment,
              getMomentFromFormValue: getRangeSecondMomentFromFormValue,
              outputDateFormat: SERVER_DATE_TIME_FORMAT,
              valueKey: 'upTo',
              groupClassName: secondInputGroupClassName,
              displayDateFormat,
              calendarProps,
              inputProps: secondInputProps,
            },
          ]}
          {...props}
        />
      )
    } else {
      return (
        <DatePicker
          placeholder={`%F ${RANGE_DISPLAY_SEPARATOR} %F`}
          renderFooter={this.renderCalendardFooter}
          getMomentFromFormValue={getMomentFromFormValue}
          getFormValueFromMoment={getFormValueFromMoment}
          getFormattedInputValue={getFormattedInputValue}
          getDateValueOnChange={getDateValueOnChange}
          outputDateFormat={SERVER_DATE_TIME_FORMAT}
          calendarComponent={RCRangeCalendar}
          calendarProps={calendarProps}
          displayDateFormat={displayDateFormat}
          {...props}
        />
      )
    }
  }
}

export default DateRangePicker
