import React from 'react'
import { replace } from 'connected-react-router'

import { callApi } from '@leveris/platform-api'
import { objectValues } from '@leveris/library-utils/object'
import {
  isIntlMessage,
  prefixedRelativeUrl,
  isDefined,
} from '@leveris/library-utils/common'
import { setFormValidationStatus } from '@leveris/form'
import FormattedMessage from '@leveris/library-formatted-message'
import {
  addNotification,
  NOTIFICATION_TYPES,
} from '@leveris/library-notifications'
import { isAuthenticated, resetContext } from '@leveris/platform-auth'

import {
  LIB_AUTH_PROCESS_ERROR_CODES,
  LIB_AUTH_VERIFY_STEP_ERROR_CODES,
} from '../enums'

import {
  getVerifyStepErrorMessage,
} from './utils'
import messages from './messages'

import {
  LIB_AUTH_START_PROCESS_REQUEST,
  LIB_AUTH_START_PROCESS_SUCCESS,
  LIB_AUTH_START_PROCESS_ERROR,
  LIB_AUTH_VALIDATION_PROCESS_REQUEST,
  LIB_AUTH_VALIDATION_PROCESS_SUCCESS,
  LIB_AUTH_VALIDATION_PROCESS_ERROR,
  LIB_AUTH_SET_ACTIVE_SCENARIO,
  LIB_AUTH_RESET,
  LIB_AUTH_GET_SCENARIOS_REQUEST,
  LIB_AUTH_GET_SCENARIOS_SUCCESS,
  LIB_AUTH_GET_SCENARIOS_ERROR,
  LIB_AUTH_REINITIALIZE_DETAIL_REQUEST,
  LIB_AUTH_REINITIALIZE_DETAIL_SUCCESS,
  LIB_AUTH_REINITIALIZE_DETAIL_ERROR,
  LIB_AUTH_UPDATE_SCENARIO_DATA,
  LIB_AUTH_APPLICATION_CHANNEL,
  AUTH_STEPS_FORM_NAME,
  LIB_AUTH_SCENARIO_PROPS,
} from './constants'

/**
 * Generate validations message by type
 * @param {Array} authDetailTypes
 * @return {Object}
 */
const generateErrorMappingMessages = authDetailTypes => {
  const errorMapping = objectValues(LIB_AUTH_PROCESS_ERROR_CODES).reduce((reduct, key) => {
    reduct[key] = messages[`auth-${key}`]
    return reduct
  }, {})

  if (Array.isArray(authDetailTypes)) {
    authDetailTypes.forEach(authDetailType => {
      objectValues(LIB_AUTH_PROCESS_ERROR_CODES).forEach(key => {
        const message = messages[`auth-${authDetailType}-${key}`]
        if (isIntlMessage(message)) {
          errorMapping[key] = message
        }

        objectValues(LIB_AUTH_VERIFY_STEP_ERROR_CODES).forEach(errorCode => {
          const message = messages[`auth-${authDetailType}-${key}-${errorCode}`]
          if (isIntlMessage(message)) {
            errorMapping[key + '.' + errorCode] = message
          }
        })
      })
    })
  }

  return errorMapping
}

/**
 * Action creator for start auth process
 * @param {Object} endpoints
 * @param {string} appContext
 * @param {string} idAuthProcess
 * @param {string} scenarioCode
 * @param {string} formName
 * @param {function} onSuccess
 * @param {function} onError
 * @param {Immutable.map} scenarioData
 * @return {Object}
 */
export const startAuthProcess = (
  endpoints,
  appContext,
  idAuthProcess,
  scenarioCode,
  formName,
  onSuccess,
  onError,
  scenarioData,
) => callApi({
  endpoint: endpoints.postAuthProcessesStart,
  actions: {
    request: LIB_AUTH_START_PROCESS_REQUEST,
    success: [
      LIB_AUTH_START_PROCESS_SUCCESS,
      onSuccess,
    ],
    error: resp => {
      const {
        errors = [],
      } = resp

      return [
        ...errors.map(error => {
          const {
            code,
            data: {
              errorCode,
            },
          } = error

          if (code === LIB_AUTH_PROCESS_ERROR_CODES.STEP_INITIALIZATION_FAILED && errorCode) {
            return addNotification({
              text: (
                <FormattedMessage
                  {...messages.specificInitializationFailed}
                  values={{ code: errorCode }}
                />
              ),
              type: NOTIFICATION_TYPES.DANGER,
            })
          }
        }),
        LIB_AUTH_START_PROCESS_ERROR,
        onError,
      ]
    },
  },
  params: {
    idAuthProcess,
  },
  body: {
    scenarioCode,
  },
},
{
  formName,
  scenarioCode,
  scenarioData,
  errorMappings: {
    messages: generateErrorMappingMessages(),
  },
},
)

/**
 * Action creator for validate auth process step
 * @param {Object} endpoints
 * @param {string} appContext
 * @param {string} idAuthProcess
 * @param {Object} values
 * @param {string} formName
 * @param {function} onSuccess
 * @param {function} onError
 * @param {function} getSession
 * @return {Object}
 */
export const validateAuthProcess = (
  endpoints,
  appContext,
  idAuthProcess,
  values,
  formName,
  onSuccess = () => { },
  onError = () => { },
  getSession = () => { },
) => callApi({
  endpoint: endpoints.postAuthProcessesVerifyStep,
  actions: {
    request: LIB_AUTH_VALIDATION_PROCESS_REQUEST,
    success: [
      onSuccess,
      LIB_AUTH_VALIDATION_PROCESS_SUCCESS,
    ],
    error: resp => {
      const {
        errors = [],
      } = resp

      const error = errors[0]
      const [ message, values ] = getVerifyStepErrorMessage(error)

      const {
        data: {
          errorCode,
        } = {},
      } = error

      const formattedMessage = (
        <FormattedMessage
          {...message}
          values={values}
        />
      )

      const ret = [
        LIB_AUTH_VALIDATION_PROCESS_ERROR,
        onError,
        message && setFormValidationStatus(formName, { message: formattedMessage }),
      ]

      if (errorCode === LIB_AUTH_VERIFY_STEP_ERROR_CODES.IDENTITY_LOCKED) {
        if (isAuthenticated()) {
          return [
            ...ret,
            resetContext(true),
            addNotification({
              text: formattedMessage,
              type: NOTIFICATION_TYPES.DANGER,
            }),
          ]
        }

        return [
          ...ret,
          replace(prefixedRelativeUrl('/')),
          resetAuthorization(),
          getSession(),
          addNotification({
            text: formattedMessage,
            type: NOTIFICATION_TYPES.DANGER,
          }),
        ]
      }

      return ret
    },
  },
  body: {
    currentStepValues:
      Object.keys(values).map(key => (
        {
          securityDetailType: key,
          value: values[key],
        })
      ),
  },
  params: {
    idAuthProcess,
  },
}, {
  formName,
  preventFormRefresh: true,
  errorMappings: {
    messages: generateErrorMappingMessages(),
  },
})

/**
 * Action creator for set active scenario
 * @param {string} scenarioCode
 * @param {Immutable.map} scenarioData
 * @return {Object}
 */
export const setActiveScenario = (scenarioCode, scenarioData) => ({
  type: LIB_AUTH_SET_ACTIVE_SCENARIO,
  payload: {
    code: scenarioCode,
    data: scenarioData,
  },
})

/**
 * Action for loading applicant
 * @param {Object} endpoints
 * @param {string} authContext
 * @param {string} idAuthProcess
 * @param {function} startProcess
 * @return {Object}
 */
export const getScenarios = (
  endpoints,
  authContext,
  idAuthProcess,
  startProcess = () => {},
) => {
  return callApi({
    endpoint: endpoints.postAuthProcessesScenariosList,
    actions: {
      request: LIB_AUTH_GET_SCENARIOS_REQUEST,
      success: [
        LIB_AUTH_GET_SCENARIOS_SUCCESS,
        (payload = {}) => {
          const {
            data: [
              scenario = {},
            ],
          } = payload
          if (isDefined(scenario[LIB_AUTH_SCENARIO_PROPS.CODE])) {
            startProcess(
              endpoints,
              authContext,
              idAuthProcess,
              scenario[LIB_AUTH_SCENARIO_PROPS.CODE],
              AUTH_STEPS_FORM_NAME,
            )
          }
        },
      ],
      error: LIB_AUTH_GET_SCENARIOS_ERROR,
    },
    params: {
      idAuthProcess,
    },
    body: {
      filter: {
        channel: LIB_AUTH_APPLICATION_CHANNEL,
      },
    },
  })
}

/**
 * Reinitialize security detail (also know as resend otp request)
 * @param {Object} endpoints
 * @param {string} appContext
 * @param {string} idAuthProcess
 * @param {string} securityDetailType
 * @param {string} formName
 * @param {function} onSuccess
 * @returns {Object}
 */
export const reinitializeSecurityDetail =
  (endpoints, appContext, idAuthProcess, securityDetailType, formName, onSuccess) => {
    return callApi({
      endpoint: endpoints.postAuthProcessesReinitializeSecurityDetail,
      actions: {
        request: LIB_AUTH_REINITIALIZE_DETAIL_REQUEST,
        success: [
          LIB_AUTH_REINITIALIZE_DETAIL_SUCCESS,
          onSuccess,
        ],
        error: LIB_AUTH_REINITIALIZE_DETAIL_ERROR,
      },
      params: {
        idAuthProcess,
      },
      body: {
        securityDetailType,
      },
    },
    {
      formName,
      errorMappings: {
        messages: generateErrorMappingMessages(),
      },
    })
  }

/**
 * Action creator for reset actual authorization process store
 * @return {Object}
 */
export const resetAuthorization = () => ({
  type: LIB_AUTH_RESET,
})

/**
 * Update data of active scenario action creator
 * @param {Object} data
 * @returns {Object}
 */
export const updateActiveScenariosData = data => ({
  type: LIB_AUTH_UPDATE_SCENARIO_DATA,
  payload: {
    data,
  },
})
