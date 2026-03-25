import React, { Component } from 'react'

import { createBem } from '@leveris/library-utils/bem'
import { FormattedMessage } from '@leveris/library-formatted-message'
import Pending from '@leveris/library-pending'

import messages from './messages'

const getClasses = createBem('ldb-kyc-waiting')

/**
 * Waiting page during KYC verification process
 */
export default class KYCWaitingPage extends Component {

  /**
   * Component render
   * @returns {ReactElement}
   */
  render() {
    return (
      <div className={getClasses()}>

        <div className={getClasses('pending')}>
          <Pending />
        </div>

        <div className={getClasses('message', 'title')}>
          <FormattedMessage {...messages.pageTitle} />
        </div>

        <div className={getClasses('message', 'text')}>
          <FormattedMessage {...messages.pageDescription} />
        </div>
      </div >
    )
  }
}
