import React, { Component, Fragment } from 'react'
import { Map, List, Iterable } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import FormattedMessage from '@leveris/library-formatted-message'
import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction } from '@leveris/library-utils/common'
import { addNotification, NOTIFICATION_TYPES } from '@leveris/library-notifications'
import Pending from '@leveris/library-pending'
import {
  LIB_AUTH_CURRENT_STEP_PROPS,
  LIB_AUTH_SCENARIO_PROPS,
  AUTH_STEPS_FORM_NAME,
  LIB_IN_PROGRESS_DATA_PROPS,
} from './common/authorization/constants'

import {
  resetAuthorization,
  setActiveScenario,
  getScenarios,
  validateAuthProcess,
  startAuthProcess,
  updateActiveScenariosData,
} from './common/authorization/actions'
import {
  hasAllKeysData,
  getVerifyStepErrorMessage,
} from './common/authorization/utils'
import {
  LIB_AUTH_PROCESS_STATUS,
  LIB_AUTH_SCENARIO_CODES,
} from './common/enums'

import AuthorizationSteps from './AuthorizationSteps'

import messages from './messages'
import mapStateToProps from './selectors'

/**
 * Main View component
 */
export class Authorization extends Component {

  static propTypes = {
    authContext: PropTypes.string.isRequired,
    setActiveScenario: PropTypes.func.isRequired,
    resetAuthorization: PropTypes.func.isRequired,
    addNotification: PropTypes.func.isRequired,
    getScenarios: PropTypes.func.isRequired,
    validateAuthProcess: PropTypes.func.isRequired,
    startAuthProcess: PropTypes.func.isRequired,
    formButtonsComponent: PropTypes.func.isRequired,
    finishProcessCallback: PropTypes.func.isRequired,
    endpoints: PropTypes.object.isRequired,
    activeScenario: ImmutablePropTypes.map,
    availableScenarios: ImmutablePropTypes.listOf(
      ImmutablePropTypes.mapContains({
        idScenario: PropTypes.string,
        code: PropTypes.string,
        name: PropTypes.string,
        description: PropTypes.string,
        priority: PropTypes.number,
        updateStamp: PropTypes.number,
        steps: ImmutablePropTypes.listOf(
          ImmutablePropTypes.mapContains({
            securityDetailTypes: ImmutablePropTypes.listOf(PropTypes.string),
          })),
      })),
    startProcessApiStateObject: PropTypes.shape({
      startAuthProcessRequesting: PropTypes.bool,
      startAuthProcessLoaded: PropTypes.bool,
      startAuthProcessError: PropTypes.bool,
    }),
    authStepCode: PropTypes.string,
    idAuthProcess: PropTypes.string.isRequired,
    // @see @leveris/library-leaders/GeneratedLeaders
    generatedLeadersProp: ImmutablePropTypes.mapContains({
      leadersGroups: ImmutablePropTypes.listOf(ImmutablePropTypes.list).isRequired,
      messages: ImmutablePropTypes.map.isRequired,
      item: ImmutablePropTypes.iterable.isRequired,
    }),
    getScenariosRequesting: PropTypes.bool,
    getScenariosLoaded: PropTypes.bool,
    currentStep: ImmutablePropTypes.map,
    hints: ImmutablePropTypes.list,
    securityDetailTypesAddons: ImmutablePropTypes.map,
    inProgressData: ImmutablePropTypes.mapContains({
      scenarioCode: PropTypes.oneOf(Object.values(LIB_AUTH_SCENARIO_CODES)),
      values: ImmutablePropTypes.map,
    }),
    formLabel: PropTypes.string,
    onVerifyStepErrorCallback: PropTypes.func,
    renderAdditionalContent: PropTypes.func,
    getSession: PropTypes.func,
  }

  static defaultProps = {
    authStepCode: undefined,
    isAuthProcessStarted: false,
    availableScenarios: List(),
    modalHeader: Map(messages.authorization),
    generatedLeadersProp: undefined,
    hints: List(),
    currentStep: undefined,
    formButtonsComponent: undefined,
    getScenariosLoaded: false,
    getScenariosRequesting: false,
    securityDetailTypesAddons: undefined,
    startProcessApiStateObject: undefined,
    inProgressData: undefined,
    formLabel: undefined,
    activeScenario: undefined,
    onVerifyStepErrorCallback: undefined,
    renderAdditionalContent: undefined,
    getSession: () => {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleAuthStepSubmit = bindFunction(this.handleAuthStepSubmit, this)
    this.handleValidateSuccess = bindFunction(this.handleValidateSuccess, this)
    this.handleSetActiveScenario = bindFunction(this.handleSetActiveScenario, this)
  }

  /**
   * Loading scenarios
   */
  componentDidMount() {
    const {
      idAuthProcess,
      getScenarios,
      authContext,
      inProgressData,
      validateAuthProcess,
      finishProcessCallback,
      endpoints,
      addNotification,
      onVerifyStepErrorCallback,
      setActiveScenario,
      getSession,
      startAuthProcess,
      startProcessApiStateObject: {
        startAuthProcessLoaded,
      } = {},
    } = this.props

    if (Iterable.isIterable(inProgressData)) {
      const scenarioCode = inProgressData.get(LIB_IN_PROGRESS_DATA_PROPS.SCENARIO_CODE)
      const values = inProgressData.get(LIB_IN_PROGRESS_DATA_PROPS.VALUES)
      validateAuthProcess(
        endpoints,
        authContext,
        idAuthProcess,
        values.toJS(),
        AUTH_STEPS_FORM_NAME,
        response => {
          const {
            status,
          } = response

          // TODO there are three times the same condition, move it to action success handler
          if (status === LIB_AUTH_PROCESS_STATUS.FINISH) {
            finishProcessCallback(idAuthProcess)
          } else {
            setActiveScenario(scenarioCode, values)
          }
        },
        response => {
          const {
            errors = [],
          } = response || {}

          setActiveScenario(scenarioCode, values)

          errors.forEach(error => {
            const [ message, values ] = getVerifyStepErrorMessage(error)

            if (!message) {
              return
            }

            addNotification({
              type: NOTIFICATION_TYPES.DANGER,
              text: (
                <FormattedMessage
                  {...message}
                  values={values}
                />
              ),
            })
          })

          if (isFunction(onVerifyStepErrorCallback)) {
            onVerifyStepErrorCallback(response)
          }
        },
        getSession
      )
    } else {
      getScenarios(
        endpoints,
        authContext,
        idAuthProcess,
        startAuthProcessLoaded
          ? undefined
          : startAuthProcess
      )
    }
  }

  /**
   * Component did update
   * Check all possible conditions
   * @param {Object} prevProps
   */
  componentDidUpdate() {
    const {
      availableScenarios,
      resetAuthorization,
      addNotification,
      getScenariosLoaded,
    } = this.props

    if (getScenariosLoaded && availableScenarios && availableScenarios.size === 0) {
      addNotification({
        text: <FormattedMessage {...messages.noScenario} />,
        type: NOTIFICATION_TYPES.DANGER,
      })
      resetAuthorization()
    }
  }

  /**
   * Data reset
   */
  componentWillUnmount() {
    this.props.resetAuthorization()
  }

  /**
   *
   * @param {string} scenarioCode
   * @param {Imuutable.map} data
   * @param {string} formName
   */
  handleSetActiveScenario(scenarioCode, data, formName) {
    const {
      setActiveScenario,
      startAuthProcess,
      idAuthProcess,
      authContext,
      validateAuthProcess,
      finishProcessCallback,
      availableScenarios,
      endpoints,
      onVerifyStepErrorCallback,
      getSession,
    } = this.props

    const activeScenario = availableScenarios.find(scenario =>
      scenario.get(LIB_AUTH_SCENARIO_PROPS.CODE) === scenarioCode
    )

    const firstStepSecurityDetailTypes = activeScenario.getIn([
      LIB_AUTH_SCENARIO_PROPS.STEPS,
      0,
      LIB_AUTH_CURRENT_STEP_PROPS.SECURITY_DETAIL_TYPES,
    ])

    const canVerifyImmediatelly = hasAllKeysData(firstStepSecurityDetailTypes, data)

    if (!canVerifyImmediatelly) {
      setActiveScenario(scenarioCode, data)
      startAuthProcess(
        endpoints,
        authContext,
        idAuthProcess,
        scenarioCode,
        formName,
      )
    } else {
      startAuthProcess(
        endpoints,
        authContext,
        idAuthProcess,
        scenarioCode,
        AUTH_STEPS_FORM_NAME,
        () => {
          validateAuthProcess(
            endpoints,
            authContext,
            idAuthProcess,
            data.toJS(),
            AUTH_STEPS_FORM_NAME,
            response => {
              const {
                status,
              } = response

              if (status === LIB_AUTH_PROCESS_STATUS.FINISH) {
                finishProcessCallback(idAuthProcess)
              } else {
                setActiveScenario(scenarioCode, data)
              }
            },
            response => {
              setActiveScenario(scenarioCode, data)
              if (isFunction(onVerifyStepErrorCallback)) {
                onVerifyStepErrorCallback(response)
              }
            },
            getSession
          )
        },
        undefined,
        data
      )
    }
  }

  /**
   * Renderer
   * @return {ReactNode}
   */
  render() {
    const {
      authStepCode,
      startProcessApiStateObject,
      idAuthProcess,
      authContext,
      generatedLeadersProp,
      getScenariosRequesting,
      activeScenario,
      currentStep,
      hints,
      formButtonsComponent,
      finishProcessCallback,
      securityDetailTypesAddons,
      inProgressData,
      endpoints,
      renderAdditionalContent,
      getSession,
    } = this.props

    const shouldRenderSteps = startProcessApiStateObject
      && startProcessApiStateObject.startAuthProcessLoaded || inProgressData

    if (getScenariosRequesting) {
      return <Pending />
    }

    if (shouldRenderSteps) {
      return (
        <Fragment>
          {isFunction(renderAdditionalContent) && renderAdditionalContent(currentStep)}

          <AuthorizationSteps
            authContext={authContext}
            endpoints={endpoints}
            idAuthProcess={idAuthProcess}
            startProcessApiStateObject={startProcessApiStateObject}
            authStepCode={authStepCode}
            generatedLeadersProp={generatedLeadersProp}
            activeScenario={activeScenario}
            currentStep={currentStep}
            hints={hints}
            formButtonsComponent={formButtonsComponent}
            finishProcessCallback={finishProcessCallback}
            securityDetailTypesAddons={securityDetailTypesAddons}
            getSession={getSession}
          />
        </Fragment>
      )
    }

    return <Pending />
  }
}

const mapDispatchToProps = {
  setActiveScenario,
  resetAuthorization,
  addNotification,
  getScenarios,
  startAuthProcess,
  validateAuthProcess,
  updateActiveScenariosData,
}

export default connect(mapStateToProps, mapDispatchToProps)(Authorization)
