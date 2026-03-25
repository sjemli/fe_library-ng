import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import { isEmptyString } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import SelectSearchInput from '../SelectSearchInput'
import { findAllActiveValues } from '../utils'

import Options from './Options'

const bem = createBem('lib-select-select-picker')

/**
 * Select picker component
 * Represet rollete with options
 * @param {Object} props
 * @return {ReactElement}
 */
export const SelectPicker = ({
  selected,
  filterMethod,
  showSearch = false,
  multiple = false,
  options = List(),
  onOptionClick = () => {},
  onSelectAllClick = () => {},
  onClearClick = () => {},
  focus,
  onEscape,
  setFocus,
  capitalizeFirstLetter,
}) => {
  const [ actualOptions, setActualOptions ] = useState(options)
  const [ searchValue, setSearchValue] = useState('')

  /**
   * Handle option key press
   */
  const handleOptionKeyPress = useCallback(event => {

    // close select picker
    if (event.key === 'Escape') {
      // do not close modal
      event.stopPropagation()
      onEscape()
    }
  }, [onEscape])

  /**
   * Walk thrue options and try find query by utils function
   */
  const handleSearchChange = useCallback((event = {}) => {
    const {
      currentTarget: {
        value = '',
      } = {},
    } = event
    setSearchValue(value)
    setFocus(undefined)
    if (isEmptyString(value)) {
      setActualOptions(options)
    }

    const actualOptions = options.map(option => {
      const filterText = option.get('filterText', option.get('label'))

      if (option.has('optGroup')) {
        return option.update('optGroup', options => {
          return options.map(option => {
            const filterText = option.get('filterText', option.get('label'))
            if (filterMethod(value, filterText)) {
              return option
            }

            return false
          }).filter(Boolean)
        })
      }

      if (filterMethod(value, filterText)) {
        return option
      }

      return false
    }).filter(Boolean)

    setActualOptions(actualOptions)
  }, [ filterMethod, options, setFocus ])

  const classes = composeClassName(
    bem(undefined, multiple && 'multiple'),
    bem(),
  )

  const activeOptions = findAllActiveValues(actualOptions)

  return (
    <div className={classes}>
      {showSearch && (
        <SelectSearchInput
          multiple={multiple}
          onChange={handleSearchChange}
          onSelectAllClick={onSelectAllClick}
          onClearClick={onClearClick}
          showDeleteSearchIcon={searchValue.length > 0}
          value={searchValue}
          onEscape={handleOptionKeyPress}
        />
      )}
      <Options
        className={bem('options')}
        multiple={multiple}
        selected={selected}
        options={actualOptions}
        onOptionClick={onOptionClick}
        showSearch={showSearch}
        focus={focus}
        activeOptions={activeOptions}
        onEscape={onEscape}
        setFocus={setFocus}
        capitalizeFirstLetter={capitalizeFirstLetter}
      />
    </div>
  )
}

SelectPicker.propTypes = {
  selected: PropTypes.array.isRequired,
  filterMethod: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
  onClearClick: PropTypes.func,
  onOptionClick: PropTypes.func,
  onSelectAllClick: PropTypes.func,
  options: ImmutablePropTypes.list,
  showSearch: PropTypes.bool,
  focus: PropTypes.number,
  onEscape: PropTypes.func,
  setFocus: PropTypes.func,
  capitalizeFirstLetter: PropTypes.bool,
}

SelectPicker.defaultProps = {
  showSearch: false,
  multiple: false,
  options: List(),
  onOptionClick: () => {},
  onSelectAllClick: () => {},
  onClearClick: () => {},
  focus: undefined,
  onEscape: () => {},
  setFocus: () => {},
  capitalizeFirstLetter: false,
}

export default SelectPicker
