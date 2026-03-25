/* eslint-disable react/display-name */
import React, { memo, useMemo } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Iterable } from 'immutable'

import Button from '@leveris/library-button'
import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import {
  isDefined,
  isIntlMessage,
} from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'

import messages from './messages'

const bem = createBem('lib-select-select-input')

/**
 * Find selected label
 * @param {Array} options
 * @param {Array} selected
 * @param {Boolean} multiple
 * @param {Boolean} inFilter
 * @param {ReactElement} allSelectedLabel
 * @return {(ReactElement|string)}
 */
const findSelectedLabel = (
  options,
  selected,
  multiple = false,
  inFilter = false,
  allSelectedLabel,
) => {
  const selectedLength = selected.length

  if (multiple && (options.size === selectedLength || ((selectedLength === 0) && inFilter))) {
    return isDefined(allSelectedLabel)
      ? allSelectedLabel
      : (
        <FormattedMessage
          {...messages.allSelected}
        />
      )
  }

  if (selectedLength === 0) {
    return <FormattedMessage {...messages.select} />
  }

  if (multiple) {
    return (
      <FormattedMessage
        {...messages.selected}
        values={{
          value: selectedLength,
        }}
      />
    )
  }

  let selectedLabel

  const select = selected[0]
  options.forEach(option => {

    const label = option.get('label')
    const labelMessage = option.get('labelMessage')
    const labelValues = option.get('labelValues')
    const value = option.get('value')
    const optGroup = option.get('optGroup')

    if (isDefined(selectedLabel)) {
      return
    }

    if (value === select) {
      selectedLabel = (
        label || (isIntlMessage(labelMessage) && (
          <FormattedMessage {...labelMessage} values={labelValues} />
        )))
      return
    }

    if (Iterable.isIterable(optGroup)) {
      selectedLabel = findSelectedLabel(optGroup, selected)
    }
  })

  return selectedLabel
}

/**
 * Select input component
 * Visual selection
 * @return {ReactElement}
 */
export const SelectInput = React.forwardRef(({
  id,
  className,
  inputFullClassName,
  selected,
  options,
  children,
  selectPickerOpen,
  onSelectPickerOpen,
  onBlur,
  onFocus,
  disabled,
  multiple,
  loading,
  nullOptionValue,
  inFilter,
  capitalizeFirstLetter,
  allSelectedLabel,
}, ref) => {

  const memoSelectedLabel = useMemo(
    () => findSelectedLabel(options, selected, multiple, inFilter, allSelectedLabel),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(options), JSON.stringify(selected), multiple]
  )

  const selectedLabel = loading
    ? <FormattedMessage {...messages.loading} />
    : memoSelectedLabel

  const blockClasses = composeClassName(
    bem(undefined, [
      selectPickerOpen && 'open',
    ]),
    className
  )

  const inputClasses = composeClassName(
    bem('selection', [
      disabled && 'disabled',
      selectPickerOpen && 'open',
    ]),
    inputFullClassName
  )

  const nullOptionSelected = selected.length === 0  ||
    (selected.length === 1 && selected[0] === nullOptionValue)

  return (
    <div
      className={blockClasses}
      role="select"
      onBlur={onBlur}
      ref={ref}
    >
      <Button
        id={id}
        type="button"
        option={Button.BUTTON_OPTIONS.SECONDARY}
        className={inputClasses}
        onClick={onSelectPickerOpen}
        onFocus={onFocus}
        disabled={disabled}
      >
        <div
          className={bem('selected', [
            nullOptionSelected && 'null-option',
            capitalizeFirstLetter && 'capitalize',
          ])}
        >
          {selectedLabel}
        </div>
      </Button>
      {selectPickerOpen && children}
    </div>
  )
}
)

SelectInput.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  id: PropTypes.string,
  inputFullClassName: PropTypes.string,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  onSelectPickerOpen: PropTypes.func,
  selectPickerOpen: PropTypes.bool,
  selected: PropTypes.array,
  disabled: PropTypes.bool,
  multiple: PropTypes.bool,
  options: ImmutablePropTypes.list.isRequired,
  loading: PropTypes.bool,
  nullOptionValue: PropTypes.string,
  inFilter: PropTypes.bool,
  capitalizeFirstLetter: PropTypes.bool,
  allSelectedLabel: PropTypes.node,
}

SelectInput.defaultProps = {
  id: undefined,
  className: undefined,
  inputFullClassName: undefined,
  selected: [],
  selectPickerOpen: false,
  onSelectPickerOpen: () => {},
  onBlur: () => {},
  onFocus: () => {},
  disabled: false,
  multiple: false,
  loading: false,
  nullOptionValue: undefined,
  inFilter: false,
  capitalizeFirstLetter: false,
  allSelectedLabel: undefined,
}

export default memo(SelectInput)
