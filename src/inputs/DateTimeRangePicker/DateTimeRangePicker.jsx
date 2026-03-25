import React, { Component } from 'react'
import PropTypes from 'prop-types'
import moment from 'moment'
import TimePickerPanel from 'rc-time-picker/lib/Panel'

import DateRangePicker from '@leveris/library-date-range-picker'
import { SERVER_DATE_TIME_FORMAT } from '@leveris/library-common/constants/general'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import {
  getMomentFromFormValue,
  getFormValueFromMoment,
  getRangeFirstFormValueFromMoment,
  getRangeSecondMomentFromFormValue,
  getRangeSecondFormValueFromMoment,
} from './utils'

const BLOCK_NAME = 'lib-date-time-range-picker'
const bem = createBem(BLOCK_NAME)

/**
 * Date Time Range Picker Component
 *
 * @see http://momentjs.com/docs/#/parsing/string-format/
 * @see https://www.npmjs.com/package/rc-calendar
 * @see https://github.com/yiminghe/dom-align
 *
 * @example
 *
 * <DateTimeRangePicker
 *  inputName="picker"
 *  label="Date time range picker"
 *  showSecond
 *  formOptions={{
 *    validationOptions: {
 *      required: true,
 *    },
 *  }}
 *  modifiers={[
 *    DateTimePicker.WIDTH_MODIFIER.L,
 *  ]}
  />
 */
export class DateTimeRangePicker extends Component {
  static WIDTH_MODIFIER = DateRangePicker.WIDTH_MODIFIER

  static propTypes = {
    groupClassName: PropTypes.string,
    showSecond: PropTypes.bool,
  }

  static defaultProps = {
    groupClassName: undefined,
    showSecond: false,
  }

  /**
   * Component renderer
   *
   * @returns {React.Component}
   */
  render() {
    const {
      groupClassName,
      showSecond,
      ...props
    } = this.props

    const mLocaleData = moment.localeData()

    return (
      <DateRangePicker
        groupClassName={composeClassName(bem(), groupClassName)}
        calendarProps={{
          timePicker:
            <TimePickerPanel
              showSecond={showSecond}
            />,
        }}
        displayDateFormat={`${mLocaleData.longDateFormat('l')} ${mLocaleData.longDateFormat(showSecond ? 'LTS' : 'LT')}`} // eslint-disable-line max-len
        outputDateFormat={SERVER_DATE_TIME_FORMAT}
        showSecond={showSecond}
        getMomentFromFormValue={getMomentFromFormValue}
        getFormValueFromMoment={getFormValueFromMoment}
        getRangeFirstFormValueFromMoment={getRangeFirstFormValueFromMoment}
        getRangeSecondFormValueFromMoment={getRangeSecondFormValueFromMoment}
        getRangeSecondMomentFromFormValue={getRangeSecondMomentFromFormValue}
        {...props}
      />
    )
  }
}

export default DateTimeRangePicker
