import React, { memo } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import Option from '../Option'
import Options from '../Options'

const bem = createBem('lib-select-select-picker-optgroup')

/**
 * Optgroup component
 * @param {Object} props
 * @return {ReactElement}
 */
export const Optgroup = ({
  label,
  options,
  className,
  selected = [],
  multiple = false,
  disabled = false,
  onOptionClick,
  activeOptions,
  focus,
  onArrowDown,
  onArrowUp,
  onEscape,
  capitalizeFirstLetter,
}) => {
  if (options.isEmpty()) {
    return false
  }
  const classes = composeClassName(bem(), className)

  return (
    <Option
      role="optgroup"
      className={classes}
    >
      <div className={bem('label')}>{label}</div>
      <Options
        className={bem('options')}
        disabled={disabled}
        multiple={multiple}
        selected={selected}
        options={options}
        onOptionClick={onOptionClick}
        activeOptions={activeOptions}
        focus={focus}
        onArrowDown={onArrowDown}
        onArrowUp={onArrowUp}
        onEscape={onEscape}
        capitalizeFirstLetter={capitalizeFirstLetter}
      />
    </Option>
  )
}

Optgroup.propTypes = {
  label: PropTypes.node.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  multiple: PropTypes.bool,
  onOptionClick: PropTypes.func,
  options: ImmutablePropTypes.list,
  selected: PropTypes.array,
  activeOptions: PropTypes.array,
  focus: PropTypes.number,
  onArrowDown: PropTypes.func,
  onArrowUp: PropTypes.func,
  onEscape: PropTypes.func,
  capitalizeFirstLetter: PropTypes.bool,
}

Optgroup.defaultProps = {
  options: List(),
  className: undefined,
  selected: [],
  multiple: false,
  disabled: false,
  onOptionClick: () => {},
  activeOptions: [],
  focus: undefined,
  onArrowDown: () => {},
  onArrowUp: () => {},
  onEscape: () => {},
  capitalizeFirstLetter: false,
}

export default memo(Optgroup)
