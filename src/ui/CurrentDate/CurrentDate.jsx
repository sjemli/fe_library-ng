import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import FormattedDate from '@leveris/library-formatted-date'
import { momentNow } from '@leveris/library-utils/time'

/**
 * Current date component
 */
export default class CurrentDate extends PureComponent {

  static propTypes = {
    dateFormat: PropTypes.string,
  }

  static defaultProps = {
    dateFormat: 'dddd l',
  }

  /**
   * Renders current date
   * @returns {ReactElement}
   */
  render() {
    const { dateFormat } = this.props

    return (
      <FormattedDate
        value={momentNow().format()}
        format={dateFormat}
      />
    )
  }
}
