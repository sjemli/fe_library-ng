import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import SplitFormatter from '@leveris/library-formatted-split-value'

const CHUNK_SIZE = 4

/**
 * Component converts the string to another string
 * whose content splited to 4 character chunks with the space separator
 *
 * @returns {React.Component}
 *
 * @property {string} value - input string
 * @property {string} className
 *
 * @example
 *
 * <FormattedPAN value="123456789012" />
 * output: 1234 5678 9012
 *
 */
export class FormattedPAN extends PureComponent {

  static propTypes = {
    value: PropTypes.string.isRequired,
  }

  /**
   * Component renderer
   *
   * @returns {React.Component}
   */
  render() {
    const {
      value,
      className,
    } = this.props

    return (
      <SplitFormatter
        value={value}
        size={CHUNK_SIZE}
        className={className}
      />
    )
  }
}

export default FormattedPAN
