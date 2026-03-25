import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'

import { composeClassName } from '@leveris/library-utils/components'

/**
 * Validation message component
 */
export class ValidationMessage extends Component {

  static propTypes = {
    show: PropTypes.bool,
    error: PropTypes.oneOfType([
      PropTypes.object,
      PropTypes.bool,
    ]),
  }

  static defaultProps = {
    show: false,
    error: false,
  }

  /**
   * Renderer
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      show,
      error,
    } = this.props

    const classes = composeClassName(
      'validation-message',
      className
    )

    const hasError = error
      && typeof error === 'object'
      && typeof error.message === 'object'
      && error.message.id

    if (!show) {
      return false
    }

    return (
      <div className={classes}>
        {hasError &&
          <FormattedMessage {...error.message} values={error.args || error.values} />
        }
      </div>
    )
  }

}

export default ValidationMessage
