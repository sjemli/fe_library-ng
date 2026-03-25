import React, { Component } from 'react'
import { connect } from 'react-redux'
import PropTypes from 'prop-types'
import { List, Map } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import {
  getModuleShared,
} from '@leveris/platform-shared'
import Module from '@leveris/library-module'

import Button from '@leveris/library-button'
import FormattedMessage from '@leveris/library-formatted-message'
import {
  getApiStateObject,
  generateApiStatePropTypes,
} from '@leveris/library-utils/reducer'
import { decorate } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { APPLICATION_GUIDE_POSTS } from '@leveris/library-common/constants/shared'

import Pending from '@leveris/library-pending'
import Page from '@leveris/library-page'

import { MODULE_NAME } from '../config'
import { IB_USERACTIVATION_MODULE_NAME } from '../constants'
import { REDUCER_NAME } from './reducer'
import {
  getProductApplicationList,
  disableProductApplication,
} from './actions'
import {
  IB_APPLICATION_LIST_PREFIX,
} from './constants'
import messages from './messages'

const BLOCK_NAME = 'product-application'
const bem = createBem(BLOCK_NAME)

/**
 * Bank account application step
 */
class SignUpAccountApplication extends Component {
  static propTypes = {
    getProductApplicationList: PropTypes.func.isRequired,
    idProcess: PropTypes.string,
    executeProcessStep: PropTypes.func.isRequired,
    onboardingDoneCallback: PropTypes.func,
    applicationCodes: ImmutablePropTypes.list,
    idCif: PropTypes.string,
    ...generateApiStatePropTypes(IB_APPLICATION_LIST_PREFIX),
    disableProductApplication: PropTypes.func.isRequired,
  }

  static defaultProps = {
    onboardingDoneCallback: undefined,
    applicationCodes: List(),
    idCif: undefined,
    idProcess: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)
    this.handleProductApplicationFinish = bindFunction(this.handleProductApplicationFinish, this)
    this.generateGuideposts = bindFunction(this.generateGuideposts, this)
  }

  /**
   * React lifecycle method
   */
  componentDidMount() {
    const {
      getProductApplicationList,
    } = this.props

    getProductApplicationList()
  }

  /**
   * Finish application
   */
  handleProductApplicationFinish() {
    const {
      executeProcessStep,
      idProcess,
      onboardingDoneCallback,
    } = this.props

    executeProcessStep(idProcess, undefined, onboardingDoneCallback)
  }

  /**
   * Filter application codes
   * @param {string} group
   * @returns {Immutable.map}
   */
  filterApplicationCodes(group) {
    const {
      applicationCodes,
    } = this.props

    return applicationCodes.filter(item => {
      return (item.get('group') === group)
    })
  }

  /**
   * Generate guideposts
   * @returns {Array}
   */
  generateGuideposts() {
    const {
      sharedGuideposts = Map(),
      getProductApplicationList,
      idCif,
      idProcess,
      disableProductApplication,
    } = this.props

    const generatedGuideposts = []

    sharedGuideposts.map(guidepostData => {
      const availableApplications = this.filterApplicationCodes(guidepostData.group)

      const guidepost = (<Module
        name={guidepostData.module}
        view={guidepostData.view}
        options={{
          refreshGuideposts: getProductApplicationList,
          availableApplications,
          idCif,
          idProcess,
          disableProductApplication,
          finishProductApplication: this.handleProductApplicationFinish,
        }}
        key={guidepostData.group}
      />)

      generatedGuideposts.push(guidepost)
    })

    return generatedGuideposts
  }

  /**
   * Component render method
   * @returns {ReactElement}
   */
  render() {
    const {
      accountApplicationPending,
    } = this.props

    const guideposts = this.generateGuideposts()

    return (accountApplicationPending
      ? (
        <Page
          baseClassName={bem()}
          heading={<FormattedMessage {...messages.availableProductsHeading} tagName="h1" />}
          actionButton={<Button
            className={bem('finish-applications')}
            onClick={this.handleProductApplicationFinish}
          >
            <FormattedMessage {...messages.proceedToDashboard} />
          </Button>}
        >
          {guideposts}
        </Page>
      )
      : <Pending />)
  }
}

/**
 * Map state to props
 * @param {Immutable.map} state
 * @returns {Object}
 */
const mapStateToProps = state => {
  const accAppStore = state[MODULE_NAME][REDUCER_NAME]
  const accAppPending = accAppStore.get('accountApplicationPending') || false
  const applicationCodes = accAppStore.get('applicationCodes') || List()
  const userActivationSignUp = state.modules[IB_USERACTIVATION_MODULE_NAME]['signUp']
  const idCif = userActivationSignUp.getIn([ 'processDetail', 'idCif' ])

  return {
    ...getApiStateObject(accAppStore, IB_APPLICATION_LIST_PREFIX, IB_APPLICATION_LIST_PREFIX),
    accountApplicationPending: accAppPending,
    sharedGuideposts: getModuleShared(state, APPLICATION_GUIDE_POSTS),
    applicationCodes,
    idCif,
  }
}

const mapDispatchToProps = {
  getProductApplicationList,
  disableProductApplication,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToProps)
)(SignUpAccountApplication)
