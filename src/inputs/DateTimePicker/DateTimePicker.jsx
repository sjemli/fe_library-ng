import React, { Component } from 'react'
import PropTypes from 'prop-types'
import moment from 'moment'
import TimePickerPanel from 'rc-time-picker/lib/Panel'

import DatePicker from '@leveris/library-date-picker'
import { SERVER_DATE_TIME_FORMAT } from '@leveris/library-common/constants/general'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import { getFormValueFromMoment, getMomentFromFormValue } from './utils'

const BLOCK_NAME = 'lib-date-time-picker'
const bem = createBem(BLOCK_NAME)

/**
 * Date Time Picker Component
 *
 * @see http://momentjs.com/docs/#/parsing/string-format/
 * @see https://www.npmjs.com/package/rc-calendar
 * @see https://github.com/yiminghe/dom-align
 *
 * @example
 *
 * <DateTimePicker
 *  inputName="picker"
 *  label="Date time picker"
 *  showSecond
 *  formOptions={{
 *    validationOptions: {
 *      required: true,
 *    },
 *  }}
 *  modifiers={[
 *    DatePicker.WIDTH_MODIFIER.L,
 *  ]}
  />
 */
export class DateTimePicker extends Component {
  static propTypes = {
    showSecond: PropTypes.bool,
    groupClassName: PropTypes.string,
  }

  static defaultProps = {
    showSecond: false,
    groupClassName: undefined,
  }

  static WIDTH_MODIFIER = DatePicker.WIDTH_MODIFIER

  /**
   * Component renderer
   *
   * @returns {React.Component}
   */
  render() {
    const {
      groupClassName,
      showSecond,
    } = this.props

    const mLocaleData = moment.localeData()

    const secondsClass = composeClassName(
      showSecond && `${BLOCK_NAME}_show-second`
    )

    return (
      <DatePicker
        groupClassName={composeClassName(bem(), groupClassName, secondsClass)}
        placeholder="%F"
        displayDateFormat={`${mLocaleData.longDateFormat('l')} ${showSecond
          ? mLocaleData.longDateFormat('LTS')
          : mLocaleData.longDateFormat('LT')
        }`}
        outputDateFormat={SERVER_DATE_TIME_FORMAT}
        getFormValueFromMoment={getFormValueFromMoment}
        getMomentFromFormValue={getMomentFromFormValue}
        {...this.props}
        calendarProps={{
          timePicker:
            <TimePickerPanel
              showSecond={showSecond}
            />,
        }}
      />
    )
  }
}

export default DateTimePicker
