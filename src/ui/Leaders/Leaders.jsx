import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'

import Leader from './Leader'

/**
 * List of leader components
 */
export class Leaders extends Component {

  static propTypes = {
    values: PropTypes.array,
    itemsClassName: PropTypes.string,
    labelsClassName: PropTypes.string,
    valuesClassName: PropTypes.string,
  }

  static defaultProps = {
    values: [],
    itemsClassName: '',
    labelsClassName: '',
    valuesClassName: '',
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      values,
      className,
      itemsClassName,
      labelsClassName,
      valuesClassName,
    } = this.props

    if (!Array.isArray(values)) {
      return null
    }

    var classes = composeClassName(
      'leaders-container',
      className
    )

    var itemClasses = composeClassName(
      'leader',
      itemsClassName
    )

    var labelClasses = composeClassName(
      'leader-label',
      labelsClassName
    )

    var valueClasses = composeClassName(
      'leader-value',
      valuesClassName
    )

    return (
      <div className={classes}>
        {values.filter(item => !!item).map(item => (
          <Leader
            key={item.id || item.label}
            label={item.label}
            value={item.value}
            className={item.className || itemClasses}
            labelClassName={item.labelClassName || labelClasses}
            valueClassName={item.valueClassName || valueClasses}
          />
        ))}
      </div>
    )
  }

}

export default Leaders
