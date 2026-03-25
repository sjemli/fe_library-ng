import React, { memo, Fragment, useRef, useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'

import { intlShape } from '@leveris/library-common/constants/propTypes'
import Input from '@leveris/library-input'
import Icon from '@leveris/library-icon'
import { createBem } from '@leveris/library-utils/bem'
import { decorate } from '@leveris/library-utils/common'

import SelectSearchInputAddon from '../SelectSearchInputAddon'

import messages from './messages'

const bem = createBem('lib-select-select-search-input')

/**
 * Select search input component
 * @param {Object} props
 * @return {ReactElement}
 */
const SelectSearchInput = ({
  intl: {
    formatMessage,
  },
  multiple,
  onChange,
  onSelectAllClick,
  onClearClick,
  showDeleteSearchIcon,
  value,
  onEscape,
}) => {
  const searchInputRef = useRef()

  const handleFocus = useCallback(() => {
    searchInputRef.current.inputRef.current.inputRef.current.focus()
  }, [])

  useEffect(() => {
    handleFocus()
  }, [handleFocus])

  const handleDelete = useCallback(event => {
    event.stopPropagation()
    onChange([])
    handleFocus()
  }, [onChange, handleFocus])

  /**
   * Do not send form in case of user deleting search text by pressing Enter
   */
  const handleKeyDownOnDeleteIcon = useCallback(event => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleDelete(event)
    }
  }, [handleDelete])

  /**
   * Do not send form on Enter
   */
  const handleKeyDown = useCallback(event => {
    if (event.key === 'Enter') {
      event.preventDefault()
    }

    onEscape(event)
  }, [onEscape])

  return (
    <Fragment>
      <Input
        noValidation
        placeholder={formatMessage(messages.inputPlaceholder)}
        groupClassName={bem()}
        inputClassName={bem('input', showDeleteSearchIcon && 'delete')}
        onChange={onChange}
        onClick={handleFocus}
        onKeyDown={handleKeyDown}
        modifiers={[ Input.WIDTH_MODIFIER.FULL ]}
        value={value}
        afterAddon={
          showDeleteSearchIcon && (
            <Icon
              className={bem('icon', 'delete')}
              icon={Icon.ICONS.CLOSE_BLUE}
              size={Icon.SIZES.S}
              modifiers={Icon.MODIFIERS.BUTTON}
              onClick={handleDelete}
              onKeyDown={handleKeyDownOnDeleteIcon}
              tabIndex={0}
            />
          )
        }
        ref={searchInputRef}
      />
      {multiple && (
        <SelectSearchInputAddon
          onSelectAllClick={onSelectAllClick}
          onClearClick={onClearClick}
          onEscape={onEscape}
        />
      )}
    </Fragment>
  )
}

SelectSearchInput.propTypes = {
  intl: intlShape.isRequired,
  multiple: PropTypes.bool,
  onChange: PropTypes.func,
  onClearClick: PropTypes.func,
  onSelectAllClick: PropTypes.func,
  showDeleteSearchIcon: PropTypes.bool,
  value: PropTypes.string,
  onEscape: PropTypes.func,
}

SelectSearchInput.defaultProps = {
  multiple: false,
  onChange: () => {},
  onSelectAllClick: () => {},
  onClearClick: () => {},
  showDeleteSearchIcon: false,
  value: '',
  onEscape: () => {},
}

export default decorate(
  memo,
  injectIntl,
)(SelectSearchInput)
