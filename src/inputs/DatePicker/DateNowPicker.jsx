/* eslint-disable react-hooks/exhaustive-deps */
import React, {
  useState,
  useCallback,
  useEffect,
} from 'react'
import PropTypes from 'prop-types'

import RadioGroup from '@leveris/library-radio-group'
import Radio from '@leveris/library-radio'
import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import { isFunction } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'

import DatePicker from './DatePicker'
import messages from './messages'

const BLOCK_NAME = 'lib-date-now-picker'
const bem = createBem(BLOCK_NAME)
const IMMEDIATELY = 'immediately'

/**
 * Date picker component with possibility to set immediate time
 * @example
 * <DateNowPicker
 *  inputName={'dateNowPicker'}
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
export const DateNowPicker = ({
  onChange,
  formProps,
  inputName,
  label,
  initialValue,
  disabled,
  calendarProps,
  modifiers,
  nullRadioLabel,
  groupClassName,
  inputClassName,
  labelClassName,
  ...rest
}) => {

  const formInitialValue = initialValue === ''
    ? ''
    : initialValue || IMMEDIATELY

  const [ value, setValue ] = useState(formInitialValue)

  // initialize value in form
  useEffect(() => {
    if (isFunction(onChange)) {
      onChange(initialValue)
    }

    if (isFunction(formProps.onChange)) {
      formProps.onChange(initialValue)
    }
  }, [initialValue])

  /**
   * Handle date change
   * @param {String} date
   */
  const handleDateChange = useCallback(date => {
    handleValueChange(date)

    setValue(date)
  }, [])

  /**
   * Handle radio change
   * @param {SyntheticEvent} event
   */
  const handleChange = useCallback(event => {

    // set input value to null, if there is an `immediately` value selected
    const targetValue = event.target.value === IMMEDIATELY
      ? null
      : event.target.value

    handleValueChange(targetValue)

    setValue(event.target.value)
  })

  /**
   * Handle value change
   * @param {String} value
   */
  const handleValueChange = value => {
    if (isFunction(onChange)) {
      onChange(value)
    }
    if (isFunction(formProps.onChange)) {
      formProps.onChange(value)
    }
  }

  const formValue = formProps.value === ''
    ? ''
    : formProps.value || value

  const isImmediately = value === IMMEDIATELY

  const updatedFormProps = {
    ...formProps,
    value: formValue,
  }

  const groupClasses = composeClassName(
    bem(),
    groupClassName,
  )

  return (
    <RadioGroup
      inputName={inputName}
      groupClassName={groupClasses}
      labelClassName={labelClassName}
      inputClassName={inputClassName}
      label={label}
      onChange={handleChange}
      formProps={updatedFormProps}
      initialValue={initialValue || IMMEDIATELY}
      modifiers={modifiers}
      noValidation
    >
      <Radio
        value={IMMEDIATELY}
        label={nullRadioLabel}
        option={Radio.RADIO_OPTIONS.SIMPLE}
        groupClassName={bem(IMMEDIATELY)}
        disabled={disabled}
      />
      <Radio
        value={isImmediately ? '' : updatedFormProps.value}
        option={Radio.RADIO_OPTIONS.SIMPLE}
        groupClassName={bem('date')}
        disabled={disabled}
        description={
          <DatePicker
            inputName={'date'}
            onChange={handleDateChange}
            formProps={isImmediately ? {} : updatedFormProps}
            initialValue={initialValue}
            disabled={disabled}
            calendarProps={{
              ...calendarProps,
              showToday: false,
            }}
            {...rest}
          />
        }
      />

    </RadioGroup>
  )
}

DateNowPicker.propTypes = {
  inputName: PropTypes.string.isRequired,
  formProps: PropTypes.object,
  label: PropTypes.node,
  initialValue: PropTypes.string,
  disabled: PropTypes.bool,
  nullRadioLabel: PropTypes.node,
  onChange: PropTypes.func,
  calendarProps: PropTypes.object,
  modifiers: PropTypes.array,
  groupClassName: PropTypes.string,
  inputClassName: PropTypes.string,
  labelClassName: PropTypes.string,
}

DateNowPicker.defaultProps = {
  formProps: {},
  label: undefined,
  initialValue: null,
  disabled: false,
  nullRadioLabel: <FormattedMessage {...messages.immediatelyValue} />,
  onChange: undefined,
  calendarProps: {},
  modifiers: undefined,
  groupClassName: undefined,
  inputClassName: undefined,
  labelClassName: undefined,
}

export default DateNowPicker
