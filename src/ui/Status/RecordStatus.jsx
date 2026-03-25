import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import Status from './Status'
import { RECORD_STATUS_CONFIG } from './configs'

const bem = createBem('lib-record-status')

/**
 * Validity of record status
 */
export class RecordStatus extends PureComponent {

  static propTypes = {
    status: PropTypes.string.isRequired,
  }

  static STATUS_USAGE = Status.STATUS_USAGE
  static CONFIG = RECORD_STATUS_CONFIG

  /**
   * Render product status
   * @return {ReactElement}
   */
  render() {
    const {
      status,
      className,
      ...props
    } = this.props

    return (
      <Status
        config={RECORD_STATUS_CONFIG}
        status={status}
        className={composeClassName(bem(), className)}
        {...props}
      />
    )
  }
}

export default RecordStatus
