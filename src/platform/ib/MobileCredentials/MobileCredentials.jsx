import React, { Component } from 'react'
import { FormattedMessage } from 'react-intl'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { connect } from 'react-redux'
import { List } from 'immutable'

import { injectRouter } from '@leveris/platform-router'

import { decorate } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'

import Form, { validators } from '@leveris/library-form'
import Button from '@leveris/library-button'
import Input from '@leveris/library-input'
import Select from '@leveris/library-select'

import { MODULE_NAME } from '../config'
import ProgressBar from '../common/components/ProgressBar'

import messages from './messages'
import {
  IB_MOBILE_CREDENTIALS_FORM_INPUTS,
  IB_MOBILE_CREDENTIALS_FORM,
  IB_MOBILE_OPERATION_SYSTEM_TYPES,
  IB_MOBILE_DEVICE_NAME_MAX_LENGTH,
} from './constants'
import {
  getOnDeviceSecret,
  resetState,
} from './actions'
import { REDUCER_NAME } from './reducer'

const getClasses = createBem('mobile-credentials')

/**
 * Mobile sign up step
 */
export class MobileCredentials extends Component {

  static propTypes = {
    goTo: PropTypes.func.isRequired,
    getOnDeviceSecret: PropTypes.func.isRequired,
    idProcess: PropTypes.string.isRequired,
    idCif: PropTypes.string.isRequired,
    executeProcessStep: PropTypes.func.isRequired,
    resetState: PropTypes.func.isRequired,
    deviceSecret: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.bool,
    ]).isRequired,
    stepsProgress: ImmutablePropTypes.list,
    deviceId: PropTypes.string,
    deviceName: PropTypes.string,
  }

  static defaultProps = {
    stepsProgress: List(),
    deviceId: undefined,
    deviceName: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleClickNext = bindFunction(this.handleClickNext, this)
  }

  /**
   * Reset the local store
   */
  componentWillUnmount() {
    this.props.resetState()
  }

  /**
   * Submit mobile credentials
   * @param {Object} formValues
   * @param {string} formName
   */
  handleClickNext(formValues, formName) {
    const {
      getOnDeviceSecret,
      executeProcessStep,
      idProcess,
      deviceSecret,
    } = this.props

    if (deviceSecret) {
      executeProcessStep(idProcess)
    }
    const type = formValues[IB_MOBILE_CREDENTIALS_FORM_INPUTS.OS_TYPE]
    delete formValues[IB_MOBILE_CREDENTIALS_FORM_INPUTS.OS_TYPE]

    const payload = {
      ...formValues,
      os: {
        type,
      },
      idProcess,
    }

    getOnDeviceSecret(payload, formName)
  }

  /**
   * Render content with device secret
   * @param {string} deviceName
   * @returns {ReactElement}
   */
  renderWithDeviceSecret(deviceName) {
    const {
      deviceId,
      deviceSecret,
    } = this.props

    return (
      <div className={getClasses('content', 'with-secret')}>
        <div className={getClasses('value-container', 'device-id')}>
          <FormattedMessage
            className={getClasses('label', 'device-id')}
            tagName="div"
            {...messages.deviceId}
          />
          <div className={getClasses('value', 'device-id')}>
            {deviceId}
          </div>
        </div>

        <div className={getClasses('value-container', 'device-secret')}>
          <FormattedMessage
            className={getClasses('label', 'device-secret')}
            tagName="div"
            {...messages.deviceSecret}
          />
          <div className={getClasses('value', 'device-secret')}>
            {deviceSecret}
          </div>
        </div>

        <div className={getClasses('value-container', 'device-name')}>
          <FormattedMessage
            className={getClasses('label', 'device-name')}
            tagName="div"
            {...messages.deviceName}
          />
          <div className={getClasses('value', 'device-name')}>
            {deviceName}
          </div>
        </div>

        <div className={getClasses('footer')}>
          <Button
            type="button"
            className={getClasses('button', 'submit')}
            enableOnFormDirty={false}
            onClick={this.handleClickNext}
          >
            <FormattedMessage {...messages.continue} />
          </Button>
        </div>
      </div>
    )
  }

  /**
   * Render component
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
      deviceSecret,
      deviceName,
      deviceId,
    } = this.props

    const titleMessage = deviceSecret
      ? messages.titleSetId
      : messages.title

    return (
      <div className={getClasses()}>
        <div className={getClasses('container')}>
          <div className={getClasses('box')}>

            <FormattedMessage
              tagName="h1"
              className={getClasses('title')}
              {...titleMessage}
            />

            <ProgressBar stepsProgress={stepsProgress} />

            {deviceSecret && this.renderWithDeviceSecret(deviceName)}

            {!deviceSecret &&
              <Form
                formName={IB_MOBILE_CREDENTIALS_FORM}
                onSubmit={this.handleClickNext}
                className={getClasses('content', 'without-secret')}
              >

                <Input
                  inputName={IB_MOBILE_CREDENTIALS_FORM_INPUTS.DEVICE_ID}
                  label={<FormattedMessage {...messages.deviceId} />}
                  initialValue={deviceId}
                  formOptions={{
                    validationOptions: {
                      required: true,
                    },
                  }}
                />

                <Input
                  inputName={IB_MOBILE_CREDENTIALS_FORM_INPUTS.DEVICE_NAME}
                  label={<FormattedMessage {...messages.deviceName} />}
                  initialValue={deviceName}
                  formOptions={{
                    validationOptions: {
                      required: true,
                    },
                  }}
                  validators={[
                    validators.maxLength(IB_MOBILE_DEVICE_NAME_MAX_LENGTH),
                  ]}
                />

                <Select
                  inputName={IB_MOBILE_CREDENTIALS_FORM_INPUTS.OS_TYPE}
                  label={<FormattedMessage {...messages.operationSystemType} />}
                  initialValue={IB_MOBILE_OPERATION_SYSTEM_TYPES.IOS}
                  options={
                    Object.keys(IB_MOBILE_OPERATION_SYSTEM_TYPES).map(type => ({
                      value: IB_MOBILE_OPERATION_SYSTEM_TYPES[type],
                      labelMessage: messages[`osType-${IB_MOBILE_OPERATION_SYSTEM_TYPES[type]}`],
                    }))
                  }
                  formOptions={{
                    validationOptions: {
                      required: true,
                    },
                  }}
                />

                <div className={getClasses('footer')}>
                  <Button
                    type="submit"
                    className={getClasses('button', 'submit')}
                    enableOnFormDirty={false}
                  >
                    <FormattedMessage {...messages.continue} />
                  </Button>
                </div>

              </Form>
            }

          </div>
        </div>
      </div>
    )
  }
}

/**
 * Map state to props
 * @param {Object} state
 * @returns {Object}
 */
const mapStateToProps = state => {
  const mobileCredentialsState = state[MODULE_NAME][REDUCER_NAME]

  return {
    deviceSecret: mobileCredentialsState.get('deviceSecret', false),
    deviceName: mobileCredentialsState.get('deviceName', window.navigator.userAgent),
    deviceId: mobileCredentialsState.get('deviceId'),
  }
}

const mapDispatchToProps = {
  getOnDeviceSecret,
  resetState,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToProps),
  injectRouter
)(MobileCredentials)
