import React, { Component } from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Iterable, Map } from 'immutable'

import { isUndefined, decorate } from '@leveris/library-utils/common'
import { bindFunction, reportError, ERROR_CATEGORY } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import Form, { resetForm, refreshForm } from '@leveris/form'
import { GeneratedLeaders } from '@leveris/library-leaders'
import FormMessage from '@leveris/library-form-message'
import { addNotification, NOTIFICATION_TYPES } from '@leveris/library-notifications'

import { LIB_AUTH_SECURITY_DETAILS } from '../config'
import { LIB_AUTH_PROCESS_STATUS } from '../common/enums'
import {
  LIB_AUTH_CURRENT_STEP_PROPS,
  LIB_AUTH_HINTS_ITEM_PROPS,
  AUTH_STEPS_FORM_NAME,
} from '../common/authorization/constants'
import {
  validateAuthProcess,
  startAuthProcess,
  reinitializeSecurityDetail,
  updateActiveScenariosData,
} from '../common/authorization/actions'

import mapStateToProps from './selectors'

const BLOCK_NAME = 'lib-authorization-steps'
const bem = createBem(BLOCK_NAME)

/**
 * Handles logic and rendering of authorization steps
 */
export class AuthorizationSteps extends Component {
  static propTypes = {
    authContext: PropTypes.string.isRequired,
    validateAuthProcess: PropTypes.func.isRequired,
    startAuthProcess: PropTypes.func.isRequired,
    reinitializeSecurityDetail: PropTypes.func.isRequired,
    addNotification: PropTypes.func.isRequired,
    endpoints: PropTypes.object.isRequired,
    startProcessApiStateObject: PropTypes.object,
    idAuthProcess: PropTypes.string,
    // @see @leveris/library-leaders/GeneratedLeaders
    generatedLeadersProp: ImmutablePropTypes.mapContains({
      leadersGroups: ImmutablePropTypes.listOf(ImmutablePropTypes.map).isRequired,
      messages: ImmutablePropTypes.map.isRequired,
      item: ImmutablePropTypes.iterable.isRequired,
    }),
    activeScenario: ImmutablePropTypes.map.isRequired,
    updateActiveScenariosData: PropTypes.func.isRequired,
    resetForm: PropTypes.func.isRequired,
    currentStep: ImmutablePropTypes.map,
    hints: ImmutablePropTypes.list,
    formButtonsComponent: PropTypes.func.isRequired,
    finishProcessCallback: PropTypes.func,
    validateStepRequesting: PropTypes.bool,
    validateStepLoaded: PropTypes.bool,
    validateStepError: PropTypes.bool,
    lastUpdate: PropTypes.instanceOf(Date),
    securityDetailTypesAddons: ImmutablePropTypes.map,
    getSession: PropTypes.func,
  }

  static defaultProps = {
    isAuthProcessStarted: false,
    idAuthProcess: undefined,
    generatedLeadersProp: undefined,
    currentStep: undefined,
    hints: Map(),
    formButtonsComponent: undefined,
    finishProcessCallback: undefined,
    validateStepRequesting: undefined,
    validateStepLoaded: undefined,
    lastUpdate: undefined,
    validateStepError: undefined,
    securityDetailTypesAddons: undefined,
    startProcessApiStateObject: undefined,
    getSession: () => {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleAuthStepSubmit = bindFunction(this.handleAuthStepSubmit, this)
    this.handleValidateSuccess = bindFunction(this.handleValidateSuccess, this)
    this.handleValidateError = bindFunction(this.handleValidateError, this)
    this.handleResend = bindFunction(this.handleResend, this)
  }

  /**
   * Resend handler
   * @param {string} securityDetail
   * @param {Object} successMessage
   */
  handleResend(securityDetail, successMessage) {
    const {
      reinitializeSecurityDetail,
      idAuthProcess,
      authContext,
      endpoints,
      addNotification,
    } = this.props

    reinitializeSecurityDetail(
      endpoints,
      authContext,
      idAuthProcess,
      securityDetail,
      AUTH_STEPS_FORM_NAME,
      () => {
        addNotification({
          text: successMessage,
          type: NOTIFICATION_TYPES.SUCCESS,
        })
      })
  }

  /**
   * Handle auth step form submit
   * Save and move to next step if is set
   * @param {Object} values - Object must contain string value with key by Auth step code
   * @param {string} formName
   */
  handleAuthStepSubmit(values, formName) {
    const {
      authContext,
      endpoints,
      idAuthProcess,
      validateAuthProcess,
      currentStep,
      updateActiveScenariosData,
      getSession,
    } = this.props

    const stepSecurityDetails = currentStep.get(LIB_AUTH_CURRENT_STEP_PROPS.SECURITY_DETAIL_TYPES)

    const reducedValues = stepSecurityDetails.reduce((reduct, value) => ({
      ...reduct,
      [value]: values[value],
    }), {})

    updateActiveScenariosData(reducedValues)

    validateAuthProcess(
      endpoints,
      authContext,
      idAuthProcess,
      reducedValues,
      formName,
      this.handleValidateSuccess,
      undefined,
      getSession,
    )
  }

  /**
   * Handle validate step success and do other actions
   * @param {Object} payload - Validation step success payload
   * @param {string} payload.result - One of LIB_AUTH_PROCESS_STATUS
   */
  handleValidateSuccess({ status, idAuthProcess }) {
    const {
      finishProcessCallback,
    } = this.props

    if (status === LIB_AUTH_PROCESS_STATUS.FINISH) {
      finishProcessCallback(idAuthProcess)
    }
  }

  /**
   * Renders auth component
   * @returns {ReactElement}
   */
  render() {
    const {
      generatedLeadersProp,
      idAuthProcess,
      currentStep,
      hints,
      activeScenario,
      formButtonsComponent: FormButtonsComponent,
      securityDetailTypesAddons,
    } = this.props

    if (!currentStep) {
      return false
    }

    const securityDetailTypes = currentStep
      && currentStep.get(LIB_AUTH_CURRENT_STEP_PROPS.SECURITY_DETAIL_TYPES)

    const scenarioData = activeScenario && activeScenario.get('data') || Map()

    return (
      <Form
        onSubmit={this.handleAuthStepSubmit}
        className={bem('form')}
        formName={AUTH_STEPS_FORM_NAME}
      >

        {securityDetailTypes.map((detailCode, idx) => {

          const AuthComponent = LIB_AUTH_SECURITY_DETAILS[detailCode]

          if (isUndefined(AuthComponent)) {
            return reportError(
              ERROR_CATEGORY.FORM,
              `Component for security detail '${detailCode}' is missing.`
            )
          }

          return (
            <div key={detailCode}>
              {
                Iterable.isIterable(generatedLeadersProp) &&
                <GeneratedLeaders
                  {...generatedLeadersProp.toJS()}
                  item={generatedLeadersProp.get('item')}
                />
              }

              <AuthComponent
                autoFocus={idx === 0}
                idAuthProcess={idAuthProcess}
                initialValue={scenarioData.get(detailCode)}
                hints={
                  hints.filter(h =>
                    h.get(LIB_AUTH_HINTS_ITEM_PROPS.SECURITY_DETAIL_TYPE) === detailCode
                  ).first()
                  || Map()
                }
                onResend={this.handleResend}
              />

              {securityDetailTypesAddons && securityDetailTypesAddons.get(detailCode)}
            </div>
          )
        })}

        <FormMessage
          formStatus
        />

        <FormButtonsComponent
          formProps
          currentStep={currentStep}
        />
      </Form>
    )
  }
}

const mapDispatchToProps = {
  validateAuthProcess,
  startAuthProcess,
  addNotification,
  reinitializeSecurityDetail,
  updateActiveScenariosData,
  resetForm,
  refreshForm,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToProps)
)(AuthorizationSteps)
