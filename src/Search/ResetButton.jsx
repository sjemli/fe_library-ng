import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import Button, {
  BUTTON_OPTIONS,
} from '@leveris/library-button'

import messages from './messages'

/**
 * Search component reset button
 */
export class ResetButton extends Component {

  static propTypes = {
    onClick: PropTypes.func.isRequired,
    // eslint-disable-next-line react/forbid-prop-types
    formStatusProps: PropTypes.object,
    className: PropTypes.string,
    disabled: PropTypes.bool,
    option: PropTypes.string,
  }

  static defaultProps = {
    formStatusProps:  {},
    disabled: false,
    className: undefined,
    option: BUTTON_OPTIONS.LINK,
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      formStatusProps: {
        dirty,
      } = {},
      className,
      disabled,
      onClick,
      option,
    } = this.props

    const isDisabled = !dirty || disabled

    return (
      <Button
        option={option}
        className={className}
        disabled={isDisabled}
        onClick={onClick}
      >
        <FormattedMessage {...messages.reset} />
      </Button>
    )
  }
}

export default ResetButton
