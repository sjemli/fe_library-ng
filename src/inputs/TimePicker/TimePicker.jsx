import React, { useRef, useCallback, useMemo } from 'react'
import { injectIntl } from 'react-intl'
import PropTypes from 'prop-types'
import RCTimePicker from 'rc-time-picker'

import { InputLayout } from '@leveris/library-input'
import { isFunction } from '@leveris/library-utils/common'
import { isNumber } from '@leveris/library-utils/math'
import { composeClassName } from '@leveris/library-utils/components'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import { createBem } from '@leveris/library-utils/bem'

import {
  getFormValueFromMoment,
  getMomentFromFormValue,
  isTimeStringCorrect,
} from './utils'
import {
  BACKSPACE_KEY,
  TIME_FORMATS,
  SEPARATOR,
  FIRST_SEPARATOR_POSITION,
  SECOND_SEPARATOR_POSITION,
} from './constants'

const BLOCK_NAME = 'lib-time-picker'

const bem = createBem(BLOCK_NAME)

/**
 * Time Picker component
 * @param {Object} props
 * @param {string} props.label
 * @param {string} props.secondaryLabel
 * @param {boolean} props.disabled
 * @param {Object} props.formProps
 * @param {Object} props.inputProps
 * @param {string} props.groupClassName
 * @param {Array|string} props.modifiers
 * @param {boolean} props.noValidation
 * @param {boolean} props.showSecond
 * @param {string} props.initialValue
 * @param {function} props.onChange
 *
 * @return {ReactElement}
 */
const TimePicker = props => {
  const {
    label,
    secondaryLabel,
    disabled,
    formProps,
    inputProps,
    groupClassName,
    modifiers,
    noValidation,
    showSecond,
    initialValue,
    onChange,
    value,
  } = props

  const { value: fpValue, onChange: fpOnChange } = formProps
  const format = showSecond
    ? TIME_FORMATS.WITH_SECONDS
    : TIME_FORMATS.WITHOUT_SECONDS

  const groupClasses = composeClassName(
    bem(),
    inputProps.groupClassName,
    groupClassName
  )

  const rcValue = useMemo(
    () => getMomentFromFormValue(fpValue || value, format),
    [fpValue, value, format]
  )
  const defaultValue = useMemo(
    () => getMomentFromFormValue(initialValue, format),
    [initialValue, format]
  )
  const layoutRef = useRef()

  const handleOnChange = useCallback(time => {
    const formattedTime = getFormValueFromMoment(time, format)

    // TimePicker component onChange
    if (isFunction(onChange)) {
      onChange(formattedTime)
    }

    // Form component formProps onChange
    if (isFunction(fpOnChange)) {
      fpOnChange(formattedTime)
    }
  }, [format, onChange, fpOnChange])
  const handleOnKeyDown = useCallback(event => {
    const symbol = event.key
    const isBackSpace = symbol === BACKSPACE_KEY
    const value = event.target.value
    const currentValue = symbol?.length
      ? `${value}${symbol}`
      : value
    const length = currentValue.length

    if (isBackSpace) {
      const length = value.length
      const shouldRemoveSeparator = length === FIRST_SEPARATOR_POSITION + 1
        || (showSecond && length === SECOND_SEPARATOR_POSITION + 1)
      if (shouldRemoveSeparator) {
        event.target.value = value.slice(0, length - 1)
      }
      return true
    }

    if (!isNumber(symbol)) {
      event.preventDefault()
      return true
    }

    const isCorrectTime = isTimeStringCorrect(currentValue)
    const shouldAddSeparator = length === FIRST_SEPARATOR_POSITION
      || (showSecond && length === SECOND_SEPARATOR_POSITION)

    if (!isCorrectTime) {
      event.preventDefault()
    }

    if (shouldAddSeparator) {
      event.target.value += `${SEPARATOR}${symbol}`
    }
  }, [showSecond])

  return (
    <InputLayout
      label={label}
      secondaryLabel={secondaryLabel}
      formProps={formProps}
      groupClassName={groupClasses}
      modifiers={modifiers}
      noValidation={noValidation}
      ref={layoutRef}
    >
      <RCTimePicker
        disabled={disabled}
        defaultValue={defaultValue}
        value={rcValue}
        placeholder={format.toUpperCase()}
        onChange={handleOnChange}
        format={format}
        showSecond={showSecond}
        focusOnOpen
        onKeyDown={handleOnKeyDown}
        getPopupContainer={() => layoutRef.current.layoutRef.current}
      />
    </InputLayout>
  )
}

TimePicker.propTypes = {
  label: PropTypes.node,
  secondaryLabel: PropTypes.node,
  onChange: PropTypes.func,
  formProps: PropTypes.object,
  disabled: PropTypes.bool,
  modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
  inputProps: PropTypes.object,
  groupClassName: PropTypes.string,
  noValidation: PropTypes.bool,
  showSecond: PropTypes.bool,
  initialValue: PropTypes.string,
  value: PropTypes.string,
}

TimePicker.defaultProps = {
  disabled: false,
  formProps: {},
  inputProps: {},
  datePickerProps: {},
  label: undefined,
  secondaryLabel: undefined,
  onChange: undefined,
  modifiers: '',
  groupClassName: '',
  noValidation: false,
  showSecond: false,
  initialValue: undefined,
  value: undefined,
}

const InjectedComponent = injectIntl(TimePicker)
InjectedComponent.WIDTH_MODIFIER = WIDTH_MODIFIER

export default InjectedComponent
