import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import SplitFormatter from '@leveris/library-formatted-split-value'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

const BLOCK_NAME = 'iban'
const CHUNK_SIZE = 4
const bem = createBem(BLOCK_NAME)

/**
 * Component for formatting IBAN.
 *
 * @property {string} value
 *
 * @module
 */
export class FormattedIBAN extends PureComponent {

  static propTypes = {
    value: PropTypes.string,
  }

  static defaultProps = {
    value: undefined,
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      className,
      value,
    } = this.props

    const classes = composeClassName(
      bem(),
      className,
    )

    return (
      <SplitFormatter
        value={value}
        size={CHUNK_SIZE}
        className={classes}
        chunkClassName={bem('chunk')}
      />
    )
  }
}

export default FormattedIBAN
