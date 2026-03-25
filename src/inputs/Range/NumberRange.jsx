import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  rangeFieldTypes,
} from './constants'
import Range from './Range'

/**
 * Number Range component
 */
export default class NumberRange extends Component {
  static WIDTH_MODIFIER = Range.WIDTH_MODIFIER
  static MODIFIER = Range.MODIFIER

  static propTypes = {
    options: PropTypes.arrayOf(
      PropTypes.shape({
        disabled: PropTypes.bool,
        valueKey: PropTypes.string,
        fieldType: PropTypes.string,
      })
    ),
  }

  static defaultProps = {
    options: [],
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      options: [
        firstRangeProps,
        secondRangeProps,
      ] = [],
      ...props
    } = this.props

    const numberOptions = [
      {
        ...firstRangeProps,
        fieldType: rangeFieldTypes.number,
      },
      {
        ...secondRangeProps,
        fieldType: rangeFieldTypes.number,
      },
    ]

    return (
      <Range
        options={numberOptions}
        {...props}
      />
    )
  }
}
