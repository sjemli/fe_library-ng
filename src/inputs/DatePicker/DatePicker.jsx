import React, { Component } from 'react'
import { injectIntl } from 'react-intl'
import PropTypes from 'prop-types'
import moment from 'moment'
import RCCalendar from 'rc-calendar'
import RCDatePicker from 'rc-calendar/lib/Picker'
import enUS from 'rc-calendar/lib/locale/en_US'

import FormattedMessage from '@leveris/library-formatted-message'
import Button from '@leveris/library-button'
import { InputElement, InputLayout } from '@leveris/library-input'
import { bindFunction } from '@leveris/library-utils/errors'
import { isDefined, isFunction } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import { momentNow as now } from '@leveris/library-utils/time'
import { setLocalId } from '@leveris/library-utils/inputUtils'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import {
  DATE_FORMAT,
  SERVER_DATE_TIME_FORMAT,
  HUMAN_REACTION_TIMEUOT,
} from '@leveris/library-common/constants/general'
import { createBem } from '@leveris/library-utils/bem'

import {
  getFormValueFromMoment,
  getMomentFromFormValue,
  getDateValueOnChange,
  getFormattedInputValue,
} from './utils'
import messages from './messages'

const BLOCK_NAME = 'lib-date-picker'

const bem = createBem(BLOCK_NAME)

/* eslint-disable max-len */
/**
 * Date Picker form component
 * @see http://momentjs.com/docs/#/parsing/string-format/
 * @see https://www.npmjs.com/package/rc-calendar
 * @see https://github.com/yiminghe/dom-align
 *
 * @property {Object} [align] Align config object for dom-align package
 * @property {string} [yearFormat=YYYY] Moment format param
 * @property {string} [dayFormat=D] Moment format param
 * @property {string} [outputDateFormat=DATE_FORMAT] Moment output format
 * @property {string} [monthFormat=MMMM] Moment format param
 * @property {boolean} [monthBeforeYear=true] Moment format param
 * @property {Object} [inputProps={}] Moment format param
 * @property {Object} [calendarProps={}] Moment format param
 * @property {Object} [datePickerProps={}] Moment format param
 * @property {function} [getCalendarContainer] Return element where DatePicter will be rendered
 * @property {boolean} [endOfDay] Add one day to selected date in the background - used in case of 'date to' in date range
 * @property {boolean} [startOfDay] Zero out hours
 */
class DatePicker extends Component {
  /* eslint-enable max-len */
  static propTypes = {
    inputName: PropTypes.string.isRequired,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    calendarComponent: PropTypes.elementType,
    onChange: PropTypes.func,
    formProps: PropTypes.object,
    disabled: PropTypes.bool,
    align: PropTypes.shape({
      points: PropTypes.arrayOf(PropTypes.string),
      offset: PropTypes.arrayOf(PropTypes.number),
      targetOffset: PropTypes.arrayOf(PropTypes.string),
    }),
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    yearFormat: PropTypes.string,
    dayFormat: PropTypes.string,
    outputDateFormat: PropTypes.oneOfType([ PropTypes.func, PropTypes.string ]),
    outputDateTimeFormat: PropTypes.oneOfType([ PropTypes.func, PropTypes.string ]),
    monthFormat: PropTypes.string,
    monthBeforeYear: PropTypes.bool,
    inputProps: PropTypes.object,
    calendarProps: PropTypes.object,
    datePickerProps: PropTypes.object,
    getCalendarContainer: PropTypes.func,
    groupClassName: PropTypes.string,
    endOfDay: PropTypes.bool,
    noValidation: PropTypes.bool,
    placeholder: PropTypes.string,
    getFormValueFromMoment: PropTypes.func,
    getMomentFromFormValue: PropTypes.func,
    getDateValueOnChange: PropTypes.func,
    getFormattedInputValue: PropTypes.func,
    renderFooter: PropTypes.func,
  }

  static defaultProps = {
    disabled: false,
    yearFormat: 'YYYY',
    dayFormat: 'D',
    calendarComponent: RCCalendar,
    outputDateFormat: DATE_FORMAT,
    outputDateTimeFormat: SERVER_DATE_TIME_FORMAT,
    monthFormat: 'MMMM',
    monthBeforeYear: true,
    formProps: {},
    inputProps: {},
    calendarProps: {},
    datePickerProps: {},
    align: {
      // align top left point of sourceNode with bottom left point of targetNode
      points: ['tl', 'bl'],
      // the offset DatePicker by 0px in x and 4px in y,
      offset: [0, 4],
    },
    endOfDay: false,
    label: undefined,
    secondaryLabel: undefined,
    onChange: undefined,
    modifiers: '',
    getCalendarContainer: undefined,
    groupClassName: '',
    noValidation: false,
    placeholder: '%F',
    getFormValueFromMoment,
    getMomentFromFormValue,
    getDateValueOnChange,
    getFormattedInputValue,
    renderFooter: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    this.locale = {}
    this.timeOut = undefined
    this.open = false
    this.keepFocusOnInput = false
    this.datePickerRef = React.createRef()
    this.inputRef = React.createRef()
    this.layoutRef = React.createRef()
    this.mLocaleData = moment.localeData()

    this.handleRCDatePickerChange = bindFunction(this.handleRCDatePickerChange, this)
    this.handleGetCalendarContainer = bindFunction(this.handleGetCalendarContainer, this)
    this.handleOpenChange = bindFunction(this.handleOpenChange, this)
    this.handleInputKeyPress = bindFunction(this.handleInputKeyPress, this)
    this.handleOnChange = bindFunction(this.handleOnChange, this)
    this.handleInputBlur = bindFunction(this.handleInputBlur, this)
    this.handleRangeFooterButtonClick = bindFunction(this.handleRangeFooterButtonClick, this)
    this.handleTodayButtonClick = bindFunction(this.handleTodayButtonClick, this)

    this.renderRCCalendarFooter = bindFunction(this.renderRCCalendarFooter, this)
    this.renderInput = bindFunction(this.renderInput, this)

    this.getCalendarContainer = bindFunction(this.getCalendarContainer, this)
  }

  /**
   * Handle clicking on today button
   */
  handleTodayButtonClick() {
    this.datePickerRef.current.close(
      bindFunction(this.handleRCDatePickerChange, this, now())
    )
  }

  /**
   * Handle rc-datepicker change component
   *
   * @param {Moment} date
   */
  handleRCDatePickerChange(date) {
    const {
      onChange: dpOnChange,
      formProps: { onChange: fpOnChange },
      calendarProps: {
        onChange: rcOnChange,
      },
      getFormValueFromMoment,
    } = this.props

    // React component Calendar onChange
    if (isFunction(rcOnChange)) {
      rcOnChange(date)
    }

    const outputFormat = this.getMomentFormat('output')

    const formattedDate = isFunction(getFormValueFromMoment)
      ? getFormValueFromMoment(this.props, date, outputFormat)
      : undefined

    if (formattedDate) {
      // DatePicker component onChange
      if (isFunction(dpOnChange)) {
        dpOnChange(formattedDate)
      }

      // Form component formProps onChange
      if (isFunction(fpOnChange)) {
        fpOnChange(formattedDate)
      }
    }
  }

  /**
   * Handle datePicker open change action
   * @param {boolean} open
   */
  handleOpenChange(open) {
    const {
      formProps: { onBlur },
      datePickerProps: { onOpenChange },
    } = this.props

    this.open = open
    this.keepFocusOnInput = open

    if (isFunction(onOpenChange)) {
      onOpenChange(open)
    }

    if (open === false && isFunction(onBlur)) {
      onBlur(this.inputRef.current.getInputRef())
    }
  }

  /**
   * Handle input key press
   * And start validate if something writing
   */
  handleInputKeyPress() {
    const {
      formProps: { onBlur },
      inputProps: { onKeyPress },
    } = this.props

    if (isFunction(onKeyPress)) {
      onKeyPress(...arguments)
    }

    if (isFunction(onBlur)) {
      if (isDefined(this.timeOut)) {
        clearTimeout(this.timeOut)
        this.timeOut = undefined
      }
      const inputElement = this.inputRef.current.getInputRef()
      this.timeOut = setTimeout(() => onBlur(inputElement), HUMAN_REACTION_TIMEUOT)
    }
  }

  /**
   * Handle form props onChange event for input
   * @param {SyntheticEvent} event
   */
  handleOnChange(event) {
    const {
      target: { value: elementValue },
    } = event

    const {
      formProps: {
        onChange: fpOnChange,
      },
      getDateValueOnChange,
      onChange,
    } = this.props

    if (isDefined(elementValue)) {

      if (isFunction(onChange)) {
        onChange(event)
      }

      const value = getDateValueOnChange(
        elementValue,
        this.getMomentFormat()
      )

      if (value) {
        this.handleRCDatePickerChange(value)
      } else {
        if (isFunction(fpOnChange)) {
          fpOnChange(elementValue)
        }
      }
    }

  }

  /**
   * Handle input element blur
   * @param {SyntheticEvent} event
   */
  handleInputBlur(event) {
    const {
      formProps: { onBlur },
    } = this.props

    const inputReference = this.inputRef.current.getInputRef()

    if (!this.open && isFunction(onBlur)) {
      onBlur(event)
    }

    if (this.keepFocusOnInput) {
      inputReference.focus()
      this.keepFocusOnInput = false
    }
  }

  /**
   * Get format for moment by time picker usage
   *
   * @param {string} type Use display or output Default: display
   * @return {string}
   */
  getMomentFormat(type = 'display') {
    const {
      [`${type}DateFormat`]: dateFormat = this.mLocaleData.longDateFormat('l'),
    } = this.props

    return dateFormat
  }

  /**
   * Prepare locale for calendar component
   *
   * @return {Object}
   */
  getCalendarLocale() {
    const {
      intl: { formatMessage },
    } = this.props
    const locale = {}

    Object.keys(enUS).forEach(key => {
      locale[key] = enUS[key]

      if (isDefined(messages[key])) {
        locale[key] = formatMessage(messages[key])
      }

      if (isDefined(this.props[key])) {
        locale[key] = this.props[key]
      }
    })

    return locale
  }

  /**
   * Gets placeholder value with some 'variables' replaced
   * @param {string} format
   * @param {string} momentFormat
   * @returns {string}
   */
  getPlaceholder(format, momentFormat) {
    if (typeof format !== 'string') {
      return ''
    }

    return format.replace(/%F/g, momentFormat)
  }

  /**
   * Handle get calendar container
   * @return {Element}
   */
  getCalendarContainer() {
    const {
      getCalendarContainer,
    } = this.props

    // Add to custom place from props getCalendarContainer
    if (isFunction(getCalendarContainer)) {
      return getCalendarContainer()
    }

    // Try to add to layout container
    if (isDefined(this.layoutRef.current.getLayoutRef())) {
      return this.layoutRef.current.getLayoutRef().current
    }

    // Default add to body
    return document.body
  }

  /**
   * Render input element for datepicker
   *
   * @return {ReactElement}
   */
  renderInput() {
    const {
      inputName,
      inputProps,
      disabled,
      placeholder,
      getFormattedInputValue,
      formProps,
      formProps: {
        value: formPropsValue,
      },
    } = this.props

    const momentFormat = this.getMomentFormat()
    const outputMomentFormat = this.getMomentFormat('output')
    const value = getFormattedInputValue(
      this.props,
      formPropsValue,
      outputMomentFormat,
      momentFormat
    )

    const res = (
      <InputElement
        id={this.localId}
        disabled={disabled}
        placeholder={this.getPlaceholder(placeholder, momentFormat)}
        autoComplete="off"
        {...inputProps}
        inputName={inputName}
        formProps={{
          ...formProps,
          value,
          onBlur: this.handleInputBlur,
          onChange: this.handleOnChange,
        }}
        onKeyPress={this.handleInputKeyPress}
        ref={this.inputRef}
      />
    )

    return res
  }

  /**
   * Render custom footer in calendar
   * so we can have Week and Month buttons
   *
   * @returns {React.Component}
   */
  renderRCCalendarFooter() {
    const {
      calendarProps: {
        showToday,
        timePicker,
      } = {},
    } = this.props

    if (showToday === false) {
      return false
    }

    const buttonMessage = isDefined(timePicker)
      ? messages.now
      : messages.today

    return (
      <span
        className={bem('custom-buttons')}
      >
        <Button
          type="button"
          option={Button.BUTTON_OPTIONS.LINK}
          className={bem('button', 'today')}
          onClick={this.handleTodayButtonClick}
        >
          <FormattedMessage {...buttonMessage} />
        </Button>
      </span>
    )
  }

  /**
   * Function creates month, range or ordinary calendar
   * depending on prop values
   *
   * @param {Object} calendarLocale
   * @param {string} momentFormat
   * @returns {React.Component}
   */
  renderRCCalendar(calendarLocale, momentFormat) {
    const {
      className,
      calendarProps,
      calendarComponent: RCCalendarComponent,
      renderFooter = this.renderRCCalendarFooter,
    } = this.props

    const classes = composeClassName(bem(), className)

    return (
      <RCCalendarComponent
        className={classes}
        showDateInput={false}
        showToday={false}
        locale={calendarLocale}
        format={momentFormat}
        renderFooter={bindFunction(
          renderFooter,
          this,
          this.handleRCDatePickerChange
        )}
        {...calendarProps}
      />
    )
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      label,
      secondaryLabel,
      disabled,
      formProps,
      formProps: { value },
      datePickerProps,
      inputProps,
      groupClassName,
      modifiers,
      align,
      getMomentFromFormValue,
      noValidation,
    } = this.props

    const groupClasses = composeClassName(
      bem(),
      inputProps.groupClassName,
      groupClassName
    )

    const calendarLocale = this.getCalendarLocale()
    const displayMomentFormat = this.getMomentFormat()
    const outputFormat = this.getMomentFormat('output')
    const rcCalendar = this.renderRCCalendar(
      calendarLocale,
      displayMomentFormat
    )

    const rcValue = getMomentFromFormValue(this.props, value, outputFormat)

    return (
      <InputLayout
        id={this.localId}
        label={label}
        secondaryLabel={secondaryLabel}
        formProps={formProps}
        groupClassName={groupClasses}
        modifiers={modifiers}
        ref={this.layoutRef}
        noValidation={noValidation}
      >
        <RCDatePicker
          disabled={disabled}
          align={align}
          {...datePickerProps}
          value={rcValue || now()}
          calendar={rcCalendar}
          onChange={this.handleRCDatePickerChange}
          onOpenChange={this.handleOpenChange}
          ref={this.datePickerRef}
          getCalendarContainer={this.getCalendarContainer}
        >
          {this.renderInput}
        </RCDatePicker>
      </InputLayout>
    )
  }
}

const InjectedComponent = injectIntl(DatePicker)
InjectedComponent.WIDTH_MODIFIER = WIDTH_MODIFIER

export default InjectedComponent
