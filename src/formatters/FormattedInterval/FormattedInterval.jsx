import React, { memo, useMemo } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'

import messages from './messages'

const bem = createBem('lib-formatted-interval')

/**
 * Formatted interval component
 * Format interval from - to
 *
 * @param {Object} props
 * @param {ReactNode} props.from
 * @param {ReactNode} props.to
 * @param {string} [props.className]
 * @param {string} [props.tagName=span]
 *
 * @return {ReactElement}
 */
const FormattedInterval = ({
  from,
  to,
  className,
  tagName,
}) => {
  const classes = composeClassName(
    bem(),
    className,
  )
  const values = useMemo(() => ({ from, to }), [ from, to ])

  return (
    <FormattedMessage
      {...messages.interval}
      tagName={tagName}
      className={classes}
      values={values}
    />
  )
}

FormattedInterval.propTypes = {
  from: PropTypes.node.isRequired,
  to: PropTypes.node.isRequired,
  className: PropTypes.string,
  tagName: PropTypes.string,
}

FormattedInterval.defaultProps = {
  className: undefined,
  tagName: 'span',
}

export default memo(FormattedInterval)
