import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import Module from '@leveris/library-module'

import {
  decorate,
} from '@leveris/library-utils/common'
import FormattedMessage from '@leveris/library-formatted-message'

import Page from '@leveris/library-page'

import {
  IB_DEPOSIT_MODULE,
  IB_DEPOSIT_MODULE_PRODUCTS,
  IB_PAYMENTCARD_MODULE,
  IB_PAYMENTCARD_MODULE_CARDS_GUIDEPOST,
  IB_LOAN_MANAGER_MODULE,
  IB_LOAN_MANAGER_PRODUCTS_VIEW,
  IB_COMMUNICATION_MODULE,
  IB_PINNED_INBOX_MESSAGES_VIEW,
} from '../constants'
import {
  PATH_NAMES,
} from '../navigation/constants'
import {
  resetState,
} from './actions'

import messages from './messages'

const BLOCK_NAME = 'ldb-ib-private-dashboard'

/**
 * Portal dashboard
 */
export class Dashboard extends Component {
  static propTypes = {
    resetState: PropTypes.func.isRequired,
  }

  /**
   * Renders backoffice dashboard
   * @returns {ReactNode}
   */
  render() {
    return (
      <Fragment>
        <Module
          name={IB_COMMUNICATION_MODULE}
          view={IB_PINNED_INBOX_MESSAGES_VIEW}
          options={{
            link: PATH_NAMES.INBOX,
          }}
        />
        <Page
          baseClassName={BLOCK_NAME}
          heading={<FormattedMessage {...messages.pageTitle} tagName="h1" />}
        >
          <Module
            name={IB_DEPOSIT_MODULE}
            view={IB_DEPOSIT_MODULE_PRODUCTS}
          />
          <Module
            name={IB_PAYMENTCARD_MODULE}
            view={IB_PAYMENTCARD_MODULE_CARDS_GUIDEPOST}
          />
          <Module
            name={IB_LOAN_MANAGER_MODULE}
            view={IB_LOAN_MANAGER_PRODUCTS_VIEW}
          />
        </Page>
      </Fragment>
    )
  }
}

const mapDispatchToProps = {
  resetState,
}

export default decorate(
  connect(undefined, mapDispatchToProps)
)(Dashboard)
