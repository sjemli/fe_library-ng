import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'

const BLOCK_NAME = 'email-link'

/**
 * Email component
 */
export class Email extends PureComponent {

  static propTypes = {
    value: PropTypes.string,
  }

  static defaultProps = {
    value: undefined,
  }

  /**
   * Render element
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      value,
    } = this.props

    const classes = composeClassName(
      BLOCK_NAME,
      className,
    )

    return (
      <a
        href={`mailto:${value}`}
        className={classes}
      >
        {value}
      </a>
    )
  }
}

export default Email
