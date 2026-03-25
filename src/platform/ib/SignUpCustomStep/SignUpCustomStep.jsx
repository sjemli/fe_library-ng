import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List } from 'immutable'

import Module from '@leveris/library-module'

import TermsAndConditions from '../TermsAndConditions'
import MobileCredentials from '../MobileCredentials'
import KycWaitingPage from '../KycWaitingPage'
import {
  IB_JUMIO_MODULE,
  IB_JUMIO_POI_STEP_VIEW,
  IB_JUMIO_POA_STEP_VIEW,
  IB_AGREEMENT_MODULE,
  IB_AGREENEBT_ONBOARDING_VIEW,
} from '../constants'

import {
  SU_STEP_CODE,
  SU_PROCESS_CODE,
} from './constants'

/**
 * Routing component for sign up process custom steps
 */
class SignUpCustomStep extends Component {

  static propTypes = {
    idProcess: PropTypes.string.isRequired,
    authScope: PropTypes.string.isRequired,
    idCif: PropTypes.string.isRequired,
    restoreState: PropTypes.func.isRequired,
    onboardingDoneCallback: PropTypes.func.isRequired,
    executeProcessStep: PropTypes.func.isRequired,
    stepCode: PropTypes.string,
    stepsProgress: ImmutablePropTypes.list,
    processCode: PropTypes.string,
    backendStep: PropTypes.bool,
  }

  static defaultProps = {
    stepCode: '',
    stepsProgress: List(),
    processCode: '',
    backendStep: undefined,
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      stepCode,
      idProcess,
      authScope,
      restoreState,
      executeProcessStep,
      stepsProgress,
      onboardingDoneCallback,
      processCode,
      backendStep,
    } = this.props

    if (stepCode === SU_STEP_CODE.TAC
      && idProcess) {
      return (
        <TermsAndConditions
          idProcess={idProcess}
          executeProcessStep={executeProcessStep}
          onboardingDoneCallback={onboardingDoneCallback}
          stepsProgress={stepsProgress}
        />
      )
    }

    if (stepCode === SU_STEP_CODE.GET_ON_DEVICE_SECRET) {
      return (
        <MobileCredentials
          {...this.props}
        />
      )
    }

    if (processCode === SU_PROCESS_CODE.CLIENT_ONBOARDING
      && stepCode === SU_STEP_CODE.JUMIO_POI
      && idProcess) {
      return (
        <Module
          name={IB_JUMIO_MODULE}
          view={IB_JUMIO_POI_STEP_VIEW}
          options={
            {
              idProcess,
              authScope,
              restoreState,
              executeProcessStep,
              onboardingDoneCallback,
              waitingPageComponent: KycWaitingPage,
            }
          }
        />
      )
    }

    if (processCode === SU_PROCESS_CODE.CLIENT_ONBOARDING
      && stepCode === SU_STEP_CODE.JUMIO_POA
      && idProcess) {
      return (
        <Module
          name={IB_JUMIO_MODULE}
          view={IB_JUMIO_POA_STEP_VIEW}
          options={
            {
              idProcess,
              authScope,
              restoreState,
              executeProcessStep,
              onboardingDoneCallback,
              waitingPageComponent: KycWaitingPage,
            }
          }
        />
      )
    }

    if (processCode === SU_PROCESS_CODE.POI_RETRIEVAL
      && stepCode === SU_STEP_CODE.JUMIO_POI
      && idProcess) {
      return (
        <Module
          name={IB_JUMIO_MODULE}
          view={IB_JUMIO_POI_STEP_VIEW}
          options={
            {
              idProcess,
              authScope,
              restoreState,
              executeProcessStep,
              onboardingDoneCallback,
              isResend: true,
              waitingPageComponent: KycWaitingPage,
            }
          }
        />
      )
    }

    if (processCode === SU_PROCESS_CODE.POA_RETRIEVAL
      && stepCode === SU_STEP_CODE.JUMIO_POA
      && idProcess) {
      return (
        <Module
          name={IB_JUMIO_MODULE}
          view={IB_JUMIO_POA_STEP_VIEW}
          options={
            {
              idProcess,
              authScope,
              restoreState,
              executeProcessStep,
              onboardingDoneCallback,
              isResend: true,
            }
          }
        />
      )
    }

    if (processCode === SU_PROCESS_CODE.CLIENT_ONBOARDING
      && stepCode === SU_STEP_CODE.AGREEMENT
      && idProcess) {
      return (
        <Module
          name={IB_AGREEMENT_MODULE}
          view={IB_AGREENEBT_ONBOARDING_VIEW}
          options={
            {
              idProcess,
              authScope,
              restoreState,
              executeProcessStep,
              onboardingDoneCallback,
            }
          }
        />
      )
    }

    if (backendStep) {
      return <KycWaitingPage />
    }

    return false

  }
}

export default SignUpCustomStep
