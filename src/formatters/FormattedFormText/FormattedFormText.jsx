import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

const bem = createBem('lib-formatted-form-text')

/**
 * Formatted form text
 */
export class FormattedFormText extends PureComponent {

  static propTypes = {
    label: PropTypes.node.isRequired,
    value: PropTypes.node,
    initialValue: PropTypes.node,
    className: PropTypes.string,
  }

  static defaultProps = {
    initialValue: false,
    value: false,
    className: '',
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      label,
      initialValue,
      value,
      className,
    } = this.props

    const classes = composeClassName(bem(), className)

    return (
      <div className={classes}>
        <div className={bem('label')}>
          {label}
        </div>
        <div className={bem('text')}>
          {value || initialValue}
        </div>
      </div>
    )
  }
}

export default FormattedFormText
