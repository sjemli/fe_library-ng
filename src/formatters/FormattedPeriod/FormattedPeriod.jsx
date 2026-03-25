import React, { Component } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import commonMessages from '@leveris/library-common/messages/common'
import { EMPTY_VALUE } from '@leveris/library-common/constants/general'

const YEAR_MONTHS = 12

/**
 * Formatted period
 */
class FormattedPeriod extends Component {

  static propTypes = {
    period: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    tagName: PropTypes.string,
  }

  static defaultProps = {
    period: undefined,
    tagName: 'span',
  }

  /**
   * Render period
   * @param {number} period Period in months
   * @return {ReactNode}
   */
  renderPeriod(period) {
    if (!(typeof parseInt(period) === 'number')) {
      return EMPTY_VALUE
    }
    const years = parseInt(period / YEAR_MONTHS)
    const months = period - (years * YEAR_MONTHS)
    var output = []

    if (years >= 1) {
      output.push(
        <FormattedMessage
          {...commonMessages.yearsValue}
          values={{ value: years }}
          key="periodend-years"
        />
      )
    }
    if (months >= 1) {
      if (output.length > 0) {
        output.push(' ')
        output.push(<FormattedMessage {...commonMessages.and} key="periodend-and" />)
      }
      output.push(' ')
      output.push(
        <FormattedMessage
          {...commonMessages.monthsValue}
          values={{
            value: months,
          }}
          key="periodend-months"
        />
      )
    }

    return output

  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      tagName: Tag,
      period,
      ...props
    } = this.props

    return (
      <Tag {...props}>
        {this.renderPeriod(period)}
      </Tag>
    )
  }
}

export default FormattedPeriod
