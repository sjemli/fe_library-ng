import React, { Component } from 'react'
import PropTypes from 'prop-types'

import RadioGroup from '@leveris/library-radio-group'
import Radio from '@leveris/library-radio'

/**
 * Radio group for generator form, generates radio buttons as children
 */
export default class RadioGroupGenerator extends Component {

  static propTypes = {
    radios: PropTypes.array,
  }

  static defaultProps = {
    radios: undefined,
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      radios,
      ...props
    } = this.props

    return (
      <RadioGroup {...props} >
        {Array.isArray(radios) && radios.map(
          ({ value, className, label, ...inputProps } = {}) => (
            <Radio
              key={value}
              value={value}
              label={label}
              inputClassName={className}
              {...inputProps}
            />
          )
        )}
      </RadioGroup>
    )
  }
}
