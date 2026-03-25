import React from 'react'
import PropTypes from 'prop-types'

import Button from '@leveris/library-button'
import { OptionalDropdownButton } from '@leveris/library-dropdown-button'
import FormattedMessage from '@leveris/library-formatted-message'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import messages from './messages'

const BLOCK_NAME = 'lib-card-footer-buttons'
const bem = createBem(BLOCK_NAME)

/**
 * Card footer buttons section
 * @param {Object} props
 * @param {React.ReactNode} props.dropdownButtonLabel
 * @param {array} props.buttons
 * @param {string} props.className
 * @return {ReactElement}
 */
const CardFooterButtons = props => {
  const {
    dropdownButtonLabel,
    buttons,
    className,
  } = props

  if (!Array.isArray(buttons) || buttons.length === 0) {
    return false
  }

  const [
    {
      option = Button.BUTTON_OPTIONS.SECONDARY,
      disabled,
      onClick,
      title,
    } = {},
    ...dropdownButtons
  ] = buttons

  const classes = composeClassName(
    BLOCK_NAME,
    className
  )

  return (
    <div className={classes}>
      <Button
        option={option}
        disabled={disabled}
        className={bem('primary-button')}
        onClick={onClick}
      >
        {title}
      </Button>
      {
        dropdownButtons.length > 0 &&
          <OptionalDropdownButton
            menuTitle={dropdownButtonLabel}
            menuItems={dropdownButtons}
            className={bem('dropdown-button')}
            buttonOption={Button.BUTTON_OPTIONS.SECONDARY}
          />
      }
    </div>
  )
}

CardFooterButtons.propTypes = {
  dropdownButtonLabel: PropTypes.node,
  buttons: PropTypes.arrayOf(
    PropTypes.objectOf({
      id: PropTypes.string,
      title: PropTypes.node,
      onClick: PropTypes.func,
      option: PropTypes.string,
      align: PropTypes.string,
      disabled: PropTypes.bool,
    })
  ),
  className: PropTypes.string,
}

CardFooterButtons.defaultProps = {
  dropdownButtonLabel: <FormattedMessage {...messages.dropdownButtonLabel} />,
  buttons: [],
  className: '',
}

CardFooterButtons.BUTTON_OPTIONS = Button.BUTTON_OPTIONS

export default CardFooterButtons
