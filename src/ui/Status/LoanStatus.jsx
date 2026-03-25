import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import Status from './Status'
import { LOAN_STATUS_CONFIG } from './configs'

const bem = createBem('lib-loan-status')

/**
 * Loan status
 */
export class LoanStatus extends PureComponent {

  static propTypes = {
    status: PropTypes.string.isRequired,
  }

  static STATUS_USAGE = Status.STATUS_USAGE

  /**
   * Render loan status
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
        config={LOAN_STATUS_CONFIG}
        status={status}
        className={composeClassName(bem(), className)}
        {...props}
      />
    )
  }
}

export default LoanStatus
