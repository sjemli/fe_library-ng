import React, { memo, useCallback, useRef, useEffect } from 'react'
import PropTypes from 'prop-types'

import Checkbox from '@leveris/library-checkbox'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

const bem = createBem('lib-select-select-picker-option')

/**
 * Option component
 * Represent one select option
 * @param {Object} props
 * @return {ReactElement}
 */
export const Option = ({
  children,
  className,
  value,
  role,
  selected,
  multiple,
  disabled,
  onOptionClick,
  focus,
  onArrowDown,
  onArrowUp,
  onEscape,
  handleFocus,
  isLastActiveOption,
  capitalizeFirstLetter,
}) => {

  const ref = useRef(null)
  useEffect(() => {
    if (focus) {
      // Set focus to option
      ref.current.focus()
    }

    // Scroll to selected option
    if (selected && multiple === false) {
      const options = ref.current.parentElement
      options.scrollTo(0, ref.current.offsetTop - 100)
    }
  }, [focus, selected, multiple])

  /**
   * Handle click on option
   */
  const handleOptionClick = useCallback(() => {

    if (disabled === false) {
      onOptionClick(value)
    }
  }, [ disabled, onOptionClick, value ])

  /**
   * Handle option key press
   */
  const handleOptionKeyPress = useCallback(event => {

    const {
      key,
    } = event

    // close select picker
    if (key === 'Escape') {
      // do not close modal
      event.stopPropagation()
      onEscape()
    }

    // focus to previous option
    if (key === 'ArrowUp') {
      // prevent scrolling
      event.preventDefault()
      onArrowUp()
    }

    // focus to next option
    if (key === 'ArrowDown') {
      // prevent scrolling
      event.preventDefault()
      onArrowDown()
    }

    // select option on Enter or Space
    if ((key === 'Enter' || key === ' ') && disabled === false) {
      event.preventDefault()
      onOptionClick(value)
    }

    // prevent moving focus outside Select when last option is focused
    if (isLastActiveOption && key === 'Tab' && event.shiftKey === false) {
      event.preventDefault()
    }

  }, [disabled, onArrowDown, onArrowUp, onEscape, onOptionClick, value, isLastActiveOption])

  const modifiers = [
    String(value),
    multiple && 'multiple',
    disabled && 'disabled',
    selected && 'selected',
  ]
  const classes = composeClassName(
    bem(undefined, modifiers),
    bem(undefined, capitalizeFirstLetter && 'capitalize'),
    className,
  )

  return (
    <li
      role={role}
      tabIndex={role === 'option' ? 0 : -1}
      className={classes}
      onClick={handleOptionClick}
      ref={ref}
      onKeyDown={handleOptionKeyPress}
      onKeyUp={handleFocus}
      value={value}
      disabled={disabled}
    >
      {multiple && (
        <Checkbox
          checked={selected}
          groupClassName={bem('checkbox')}
          labelClassName={bem('checkbox-label')}
          labelContainerClassName={bem('checkbox-label-container')}
          inputClassName={bem('checkbox-input')}
          validationContainerClassName={bem('checkbox-validation-container')}
          onClick={handleOptionClick}
          noValidation
          tabIndex={-1}
        />
      )}
      {children}
    </li>
  )
}

Option.propTypes = {
  children: PropTypes.node.isRequired,
  value: PropTypes.oneOfType([ PropTypes.string, PropTypes.number ]),
  className: PropTypes.string,
  disabled: PropTypes.bool,
  multiple: PropTypes.bool,
  onOptionClick: PropTypes.func,
  role: PropTypes.oneOf([ 'option', 'optgroup' ]),
  selected: PropTypes.bool,
  focus: PropTypes.bool,
  onArrowDown: PropTypes.func,
  onArrowUp: PropTypes.func,
  onEscape: PropTypes.func,
  isLastActiveOption: PropTypes.bool,
  handleFocus: PropTypes.func,
  capitalizeFirstLetter: PropTypes.bool,
}

Option.defaultProps = {
  className: undefined,
  value: '',
  role: 'option',
  selected: false,
  multiple: false,
  disabled: false,
  onOptionClick: () => {},
  focus: false,
  onArrowDown: () => {},
  onArrowUp: () => {},
  onEscape: () => {},
  isLastActiveOption: false,
  handleFocus: () => {},
  capitalizeFirstLetter: false,
}

export default memo(Option)
