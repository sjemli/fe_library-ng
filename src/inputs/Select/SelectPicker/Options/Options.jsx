import React, { memo, useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List, Iterable } from 'immutable'
import { injectIntl } from 'react-intl'

import { intlShape } from '@leveris/library-common/constants/propTypes'
import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import {
  decorate,
  isUndefined,
} from '@leveris/library-utils/common'

import Option from '../Option'
import Optgroup from '../Optgroup'

import messages from './messages'

const bem = createBem('lib-select-select-picker-options')

/**
 * Options component
 * Output list of options
 * @param {Object} props
 * @return {ReactElement}
 */
export const Options = ({
  className,
  disabled = false,
  multiple = false,
  options = List(),
  selected = [],
  onOptionClick,
  showSearch,
  intl: {
    formatMessage,
  },
  activeOptions,
  focus,
  onEscape,
  setFocus,
  capitalizeFirstLetter,
}) => {

  // Add focus to selected option
  useEffect(() => {
    if (!multiple && Array.isArray(selected) && selected.length === 1 && !showSearch) {
      const focus = activeOptions.indexOf(selected[0])
      setFocus(focus === -1 ? 0 : focus)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  /**
   * Handle arrow down click
   */
  const handleArrowDown = useCallback(() => {
    setFocus(prevFocus => {
      const newFocus = prevFocus + 1

      return newFocus < activeOptions.length ? newFocus : activeOptions.length - 1
    })
  }, [activeOptions, setFocus])

  /**
   * Handle arrow up click
   */
  const handleArrowUp = useCallback(() => {
    setFocus(prevFocus => {
      if (isUndefined(prevFocus)) {
        return 0
      }
      const newFocus = prevFocus - 1
      return newFocus > 0 ? newFocus : 0
    })
  }, [setFocus])

  /**
   * Update position of focus (in case user move focus by Tab and Shift + Tab)
   */
  const handleFocus = useCallback(() => {
    const value = document.activeElement.getAttribute('value')
    const actualFocus = activeOptions.indexOf(value)
    setFocus(actualFocus)
  }, [activeOptions, setFocus])

  if (options.isEmpty() === 0) {
    return false
  }

  if (showSearch && Iterable.isIterable(options) &&
      (options.size === 0
        || options.every(option =>
          option.has('optGroup') && option.get('optGroup', List()).size === 0
        )
      )
  ) {
    return (
      <FormattedMessage
        {...messages.nothingFound}
        className={bem('nothing-found')}
      />
    )
  }

  const classes = composeClassName(bem(), className)

  return (
    <ul
      className={classes}
      role="options"
    >
      {options.map(option => {
        const value = option.get('value')
        const label = option.get('label')
        const labelMessage = option.get('labelMessage')
        const labelValues = option.get('labelValues')
        const optionDisabled = option.get('disabled', false)

        if (option.has('optGroup')) {
          const options = option.get('optGroup')

          return (
            <Optgroup
              key={label}
              label={label}
              selected={selected}
              disabled={disabled || optionDisabled}
              multiple={multiple}
              options={options}
              className={bem('option', 'optgroup')}
              onOptionClick={onOptionClick}
              activeOptions={activeOptions}
              focus={focus}
              onArrowDown={handleArrowDown}
              onArrowUp={handleArrowUp}
              onEscape={onEscape}
              capitalizeFirstLetter={capitalizeFirstLetter}
            />
          )
        }

        return (
          <Option
            key={value}
            value={value}
            selected={selected.indexOf(value) !== -1}
            multiple={multiple}
            disabled={disabled || optionDisabled}
            className={bem('option')}
            onOptionClick={onOptionClick}
            focus={focus === activeOptions.indexOf(value)}
            onArrowDown={handleArrowDown}
            onArrowUp={handleArrowUp}
            onEscape={onEscape}
            handleFocus={handleFocus}
            isLastActiveOption={activeOptions.indexOf(value) === activeOptions.length - 1}
            capitalizeFirstLetter={capitalizeFirstLetter}
          >
            {
              label || (labelMessage && formatMessage(labelMessage, labelValues))
            }
          </Option>
        )
      })}
    </ul>
  )
}

Options.propTypes = {
  onOptionClick: PropTypes.func.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  multiple: PropTypes.bool,
  options: ImmutablePropTypes.list,
  selected: PropTypes.array,
  showSearch: PropTypes.bool,
  intl: intlShape.isRequired,
  activeOptions: PropTypes.array,
  focus: PropTypes.number,
  onEscape: PropTypes.func,
  setFocus: PropTypes.func,
  capitalizeFirstLetter: PropTypes.bool,
}

Options.defaultProps = {
  className: undefined,
  disabled: false,
  multiple: false,
  options: List(),
  selected: [],
  showSearch: false,
  activeOptions: [],
  focus: undefined,
  onEscape: () => {},
  setFocus: () => {},
  capitalizeFirstLetter: false,
}

export default decorate(
  memo,
  injectIntl,
)(Options)
