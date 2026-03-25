import React, { useState, useCallback, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import { List, Map } from 'immutable'

import ValidationMessage from '@leveris/library-validation-message'
import { messageShape } from '@leveris/library-formatted-message'
import { composeClassNames } from '@leveris/library-utils/inputUtils'
import { createBem } from '@leveris/library-utils/bem'
import { isDefined, isFunction } from '@leveris/library-utils/common'
import { isEmpty } from '@leveris/library-utils/object'
import { WIDTH_MODIFIER, MODIFIER } from '@leveris/library-common/constants/input'
import commonMessages from '@leveris/library-common/messages/common'
import { generateKey } from '@leveris/library-utils/math'

import SelectLabel from './SelectLabel'
import SelectInput from './SelectInput'
import SelectPicker from './SelectPicker'
import {
  fullTextFilter,
  mapOptionsToList,
  findAllActiveValues,
} from './utils'

const bem = createBem('lib-select')

const SHOW_SEARCH_TRESHOLD = 15

/**
 * Select control component
 * @param {Object} props
 * @return {ReactElement}
 */
export const Select = ({
  id,
  label,
  secondaryLabel,
  formProps,
  inputClassName,
  labelClassName,
  secondaryLabelClassName,
  validationClassName,
  groupClassName,
  noValidation,
  modifiers,
  filterMethod = fullTextFilter,
  options,
  showSearch,
  multiple,
  onChange: onChangeProp,
  onBlur: onBlurProp,
  onFocus: onFocusProp,
  showNullOption,
  nullOptionValue,
  nullOptionLabel,
  nullOptionLabelMessage,
  disabled,
  initialValue,
  value,
  loading,
  inFilter,
  capitalizeFirstLetter,
  allSelectedLabel,
}) => {

  const selectInputRef = React.useRef()
  const localId = isDefined(id) ? id : generateKey()
  let updatedOptions = options

  const {
    requirement,
    value: formValue,
    initialValue: formInitialValue,
    onChange,
    onBlur,
    onFocus,
    error,
    valid = true,
    isRequired,
  } = formProps

  if (multiple === false && showNullOption) {
    updatedOptions = [
      {
        value: nullOptionValue,
        label: nullOptionLabel,
        labelMessage: nullOptionLabelMessage,
        disabled: isRequired,
      },
      ...options,
    ]
  }
  const listOptions = useMemo(() => {
    return mapOptionsToList(updatedOptions)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(updatedOptions)])

  const [ selectPickerOpen, setSelectPickerOpen ] = useState(false)
  const [ selected, setSelected ] = useState()
  const showSearchInput = showSearch || listOptions.size >= SHOW_SEARCH_TRESHOLD
  // set focus to first option if there is no addons (search input, all button, ...)
  const [focus, setFocus] = useState(showSearchInput ? undefined : 0)

  // initialize selected state on component did mount
  useEffect(() => {
    let selectedValue = formValue ?? value ?? initialValue
    if (multiple === false) {
      const nullOption =
        showNullOption
          ? nullOptionValue
          : findAllActiveValues(listOptions)[0]
      selectedValue = selectedValue || nullOption

      // Check if options contains selected value
      if (listOptions.map(option => option.get('value')).toArray().indexOf(selectedValue) < 0) {
        selectedValue = (listOptions.first() || Map()).get('value')
      }
    }
    setSelected(selectedValue)

    // do not call handleChange if there is no change
    const isNoChangeInInitialValue = isEmpty(formProps)
      ? true
      : initialValue === formInitialValue

    if (
      ((initialValue === selectedValue) && isNoChangeInInitialValue)
      || value === selectedValue
      || selectedValue === nullOptionValue
    ) {
      return
    }

    handleChange(selectedValue)
  // reinicialize selected value only in case that options or initialValue are changed
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ listOptions, initialValue ])

  // update local state of selected value in case formValue is changed
  useEffect(() => {
    const selectedValue = multiple
      ? formValue
      : formValue || value || (showNullOption ? nullOptionValue : undefined)

    if (multiple) {
      setSelected(selectedValue)
    }
    else {
      setSelected(prevSelected => selectedValue ?? prevSelected)
    }
  }, [ formValue, value, multiple, nullOptionValue, showNullOption ])

  // Prevent losing focus on scrollbar click
  useEffect(() => {
    /**
     * Handle mouse down
     * @param {SyntheticEvent} event
     */
    const handleMouseDown = event => {
      if (selectInputRef.current.contains(event.target)) {
        event.preventDefault()
      }
    }

    window.addEventListener('mousedown', handleMouseDown)

    return () => [
      window.removeEventListener('mousedown', handleMouseDown),
    ]
  }, [])

  if (multiple === true && Array.isArray(selected) !== true) {
    setSelected(([ selected ]).filter(isDefined))
  }

  const inputClasses = composeClassNames({
    formProps,
    inputClassName,
    labelClassName,
    secondaryLabelClassName,
    groupClassName,
    noValidation,
    modifiers,
  }, bem())
  const validationMessageClasses =
    composeClassNames(bem('validation-container-message', validationClassName))

  /**
   * Helper function for handle change of select
   * @param {string|number|Array.<string|number>} value
   */
  const handleChange = useCallback(value => {
    setSelected(value)
    onChangeProp({
      target: { value },
      currentTarget: { value },
    })

    if (isFunction(onChange)) {
      onChange(value)
    }
  }, [onChange, onChangeProp])

  /**
   * Toggle opening of select picker
   */
  const handleSelectPickerOpenClick = useCallback(() => {
    setSelectPickerOpen(!selectPickerOpen)
    setFocus(showSearchInput ? undefined : 0)
  }, [ setSelectPickerOpen, selectPickerOpen, showSearchInput ])

  /**
   * Handle select input blur state
   */
  const handleSelectInputBlur = useCallback(event => {
    event.stopPropagation()

    window.setTimeout(() => {
      const focused = document.activeElement

      if (!selectInputRef.current.contains(focused)) {
        onBlurProp({
          target: { selected },
        })
        if (isFunction(onBlur)) {
          onBlur(selected)
        }
        setSelectPickerOpen(false)
      }
    }, 0)

  }, [onBlurProp, onBlur, selected])

  /**
   * Handle select input focus state
   */
  const handleSelectInputFocus = useCallback(() => {
    onFocusProp(selected)

    if (isFunction(onFocus)) {
      onFocus(selected)
    }
  }, [ onFocusProp, onFocus, selected])

  const handleFocusSelectPicker = useCallback(() => {
    selectInputRef.current.childNodes[0].focus()
  }, [])

  const handleCloseSelectPicker = useCallback(() => {
    setSelectPickerOpen(false)
    // set focus to select input after closing select picker
    handleFocusSelectPicker()
  }, [setSelectPickerOpen, handleFocusSelectPicker])

  /**
   * Handle click on option and save them to form storage
   */
  const handleSelectPickerClick = useCallback(value => {

    if (multiple === true) {
      setSelected(prevSelected => {
        let listSelected = List(prevSelected)
        const indexOf = listSelected.indexOf(value)
        if (indexOf !== -1) {
          listSelected = listSelected.delete(indexOf)
        } else {
          listSelected = listSelected.push(value)
        }
        const updatedSelected = listSelected.toArray()
        handleChange(updatedSelected)
        return updatedSelected
      })
      return
    }

    handleCloseSelectPicker()
    handleChange(value)
  }, [ handleChange, handleCloseSelectPicker, multiple ])

  /**
   * Handle click on select all button in select addon
   */
  const handleSelectAllClick = useCallback(() => {
    const selected = findAllActiveValues(options)
    setSelected(selected)
    handleChange(selected)
  }, [ options, handleChange ])

  /**
   * Handle click on clear button in select addon
   */
  const handleClearClick = useCallback(() => {
    setSelected([])
    handleChange([])
  }, [handleChange])

  let arrSelected = selected
  if (Array.isArray(arrSelected) === false) {
    arrSelected = [ selected ]
  }

  return (
    <SelectLabel
      {...inputClasses}
      id={localId}
      label={label}
      secondaryLabel={secondaryLabel}
      requirement={requirement}
      onClick={handleFocusSelectPicker}
    >
      <SelectInput
        {...inputClasses}
        id={localId}
        selected={arrSelected}
        options={listOptions}
        nullOptionValue={nullOptionValue}
        selectPickerOpen={selectPickerOpen}
        onSelectPickerOpen={handleSelectPickerOpenClick}
        onBlur={handleSelectInputBlur}
        onFocus={handleSelectInputFocus}
        disabled={disabled || loading}
        loading={loading}
        multiple={multiple}
        inFilter={inFilter}
        ref={selectInputRef}
        capitalizeFirstLetter={capitalizeFirstLetter}
        allSelectedLabel={allSelectedLabel}
      >
        <SelectPicker
          showSearch={showSearchInput}
          multiple={multiple}
          selected={arrSelected}
          options={listOptions}
          filterMethod={filterMethod}
          onOptionClick={handleSelectPickerClick}
          onSelectAllClick={handleSelectAllClick}
          onClearClick={handleClearClick}
          focus={focus}
          onEscape={handleCloseSelectPicker}
          setFocus={setFocus}
          capitalizeFirstLetter={capitalizeFirstLetter}
        />
      </SelectInput>
      {noValidation === false && (
        <div className={bem('validation-container')}>
          <ValidationMessage
            show={valid === false}
            error={error}
            className={validationMessageClasses}
          />
        </div>
      )}
    </SelectLabel>
  )
}

Select.propTypes = {
  options: PropTypes.array,
  id: PropTypes.string,
  filterMethod: PropTypes.func,
  formProps: PropTypes.shape({
    requirement: PropTypes.bool,
    value: PropTypes.any,
    onChange: PropTypes.func,
    onBlur: PropTypes.func,
    onFocus: PropTypes.func,
    error: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
    valid: PropTypes.bool,
    isRequired: PropTypes.bool,
    initialValue: PropTypes.any,
  }),
  initialValue: PropTypes.any,
  value: PropTypes.any,
  groupClassName: PropTypes.string,
  inputClassName: PropTypes.string,
  labelClassName: PropTypes.string,
  secondaryLabelClassName: PropTypes.string,
  validationClassName: PropTypes.string,
  label: PropTypes.node,
  secondaryLabel: PropTypes.node,
  modifiers: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.array,
  ]),
  multiple: PropTypes.bool,
  showSearch: PropTypes.bool,
  noValidation: PropTypes.bool,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  showNullOption: PropTypes.bool,
  nullOptionValue: PropTypes.any,
  nullOptionLabel: PropTypes.node,
  nullOptionLabelMessage: messageShape,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  inFilter: PropTypes.bool,
  capitalizeFirstLetter: PropTypes.bool,
  allSelectedLabel: PropTypes.node,
}

Select.defaultProps = {
  id: undefined,
  label: undefined,
  secondaryLabel: undefined,
  groupClassName: '',
  inputClassName: '',
  labelClassName: '',
  secondaryLabelClassName: '',
  validationClassName: '',
  formProps: {},
  initialValue: undefined,
  value: undefined,
  options: [],
  modifiers: [],
  multiple: false,
  showSearch: false,
  noValidation: false,
  filterMethod: fullTextFilter,
  onChange: () => {},
  onBlur: () => {},
  onFocus: () => {},
  showNullOption: false,
  nullOptionValue: '',
  nullOptionLabel: undefined,
  nullOptionLabelMessage: commonMessages.selectNullOption,
  disabled: false,
  loading: false,
  inFilter: false,
  capitalizeFirstLetter: false,
  allSelectedLabel: undefined,
}

Select.WIDTH_MODIFIER = WIDTH_MODIFIER
Select.MODIFIER = MODIFIER

export default Select
