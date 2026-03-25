import React from 'react'
import TimePickerPanel from 'rc-time-picker/lib/Panel'
import PropTypes from 'prop-types'
import moment from 'moment'

import { DateNowPicker } from '@leveris/library-date-picker'
import { SERVER_DATE_TIME_FORMAT } from '@leveris/library-common/constants/general'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import { getFormValueFromMoment } from './utils'

const BLOCK_NAME = 'lib-date-time-now-picker'
const bem = createBem(BLOCK_NAME)

/**
 * Date picker component with possibility to set immediate time
 * @example
 * <DateTimeNowPicker
 *  inputName={'dateTimeNowPicker'}
 *  label={<FormattedMessage {...messages.targetDate} />}
 *  inputProps={{
 *    groupClassName: bem(FORM_PROPS.TARGET_DATE),
 *  }}
 *  formOptions={{
 *    validators: [
 *      validators.isDate(DATE_FORMAT),
 *    ],
 *    validationOptions: {
 *      required: true,
 *      allowNull: true,
 *    },
 *  }}
 *  disabled={disabled}
 * />
 * @see './README.md'
 * @param {Object} props
 * @returns {ReactElement}
 */
export const DateTimeNowPicker = props => {
  const {
    groupClassName,
    showSecond,
  } = props

  const mLocaleData = moment.localeData()

  const secondsClass = composeClassName(
    showSecond && `${BLOCK_NAME}_show-second`
  )

  return (
    <DateNowPicker
      groupClassName={composeClassName(bem(), groupClassName, secondsClass)}
      placeholder="%F"
      displayDateFormat={`${mLocaleData.longDateFormat('l')} ${showSecond
        ? mLocaleData.longDateFormat('LTS')
        : mLocaleData.longDateFormat('LT')
      }`}
      outputDateFormat={SERVER_DATE_TIME_FORMAT}
      getFormValueFromMoment={getFormValueFromMoment}
      {...props}
      calendarProps={{
        timePicker:
          <TimePickerPanel
            showSecond={showSecond}
          />,
      }}
    />
  )
}

DateTimeNowPicker.propTypes = {
  groupClassName: PropTypes.string,
  showSecond: PropTypes.bool,
}

DateTimeNowPicker.defaultProps = {
  groupClassName: undefined,
  showSecond: false,
}

export default DateTimeNowPicker
