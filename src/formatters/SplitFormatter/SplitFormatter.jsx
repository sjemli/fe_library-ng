import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import { isEmptyString } from '@leveris/library-utils/common'

const BLOCK_NAME = 'lib-split-formatter'
const bem = createBem(BLOCK_NAME)

/**
 * Component converts the string to another string
 * whose content splited to chunks with the space separator
 *
 * @property {string} value - input string
 * @property {number} size - chunk size
 * @property {string} className
 *
 * @example
 *
 * <SplitFormatter size="2" value="12345678" />
 * output: 12 34 56 78
 */
export class SplitFormatter extends PureComponent {

  static propTypes = {
    value: PropTypes.string.isRequired,
    size: PropTypes.number.isRequired,
    chunkClassName: PropTypes.string,
  }

  static defaultProps = {
    size: 0,
    chunkClassName: '',
  }

  /**
   * Component renderer
   *
   * @returns {React.Component}
   */
  render() {
    const {
      value,
      size,
      className,
      chunkClassName,
    } = this.props

    const bemClasses = bem(null)
    const cssClasses = composeClassName(
      bemClasses,
      className,
    )

    const chunks = isEmptyString(value)
      ? ['']
      : size <= 0 || size >= value.length
        ? [value]
        : value.match(new RegExp(`.{1,${size}}`, 'g'))

    const chunksFormatted = chunks.map((chunk, i) => (
      <span
        key={`lib-split-formatter-${i}`}
        className={composeClassName(bem('chunk', i), chunkClassName)}
      >
        {chunk}
      </span>
    ))

    return (
      <span className={cssClasses}>{chunksFormatted}</span>
    )
  }
}

export default SplitFormatter
