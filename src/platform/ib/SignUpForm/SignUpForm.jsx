import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { FormattedMessage } from 'react-intl'
import { List, Map } from 'immutable'

import { injectRouter } from '@leveris/platform-router'

import Form, { VALIDATE_ON } from '@leveris/form'

import { postLanguagesList } from '@leveris/endpoints-mw-party-ib-party-user-public-ib'

import Button from '@leveris/library-button'
import FormMessage from '@leveris/library-form-message'
import {
  isDefined,
  decorate,
  isEmptyString,
} from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import injectCodelists, {
  getCodeList,
  codelistsPropType,
} from '@leveris/library-codelists'
import { createBem } from '@leveris/library-utils/bem'

import ProgressBar from '../common/components/ProgressBar'
import messages from './messages'
import {
  SU_FORM_NAME,
  BLOCK_NAME,
  SU_MOBILE_CREDENTIALS_STEP_CODE,
} from './constants'
import inputs from './inputs'

const getClasses = createBem(BLOCK_NAME)

const regComponentInputs = new RegExp('TYPE-')

/**
 * Sign up form for registering new IB users
 * used from ldb_useractivation module
 */
class SignUpForm extends Component {

  static propTypes = {
    onSubmit: PropTypes.func.isRequired,
    title: PropTypes.string.isRequired,
    formProperties: ImmutablePropTypes.list,
    stepsProgress: ImmutablePropTypes.list,
    countriesCodelist: ImmutablePropTypes.map,
    stepCode: PropTypes.string,
    stepParams: ImmutablePropTypes.list,
    codelists: codelistsPropType.isRequired,
  }

  static defaultProps = {
    formProperties: List(),
    stepsProgress: List(),
    stepParams: List(),
    countriesCodelist: Map(),
    stepCode: '',
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleExecuteStep = bindFunction(this.handleExecuteStep, this)
    this.renderStep = bindFunction(this.renderStep, this)
    this.passwordRef = React.createRef()
  }

  /**
   * Prepare data for submitting
   *
   * @param {Object} formValues
   * @param {string} formName
   */
  handleExecuteStep(formValues, formName) {
    const {
      onSubmit,
    } = this.props

    const formData = {}
    let componentData = Map()

    Object.keys(formValues).forEach(key => {
      if (isDefined(formValues[key]) && !isEmptyString(formValues[key])) {
        if (regComponentInputs.test(key)) {
          const type = (key.split('-'))[1]
          const id = (key.split('-'))[2]

          componentData = componentData.mergeIn(
            [type],
            Map({
              type,
              data: [
                ...componentData.getIn([type, 'data'], []),
                {
                  identification: id,
                  value: formValues[key],
                },
              ],
            })
          )
        } else {
          formData[key] = formValues[key]
        }
      }
    })

    const componentValues = componentData.isEmpty()
      ? undefined
      : componentData.toList().toJS()

    onSubmit(formData, formName, componentValues)
  }

  /**
   * Renders sign up step
   * @return {Array.ReactElement}
   */
  renderStep() {
    const {
      countriesCodelist,
      stepParams,
      formProperties,
      codelists,
    } = this.props

    const {
      data: languagesCodelist,
    } = getCodeList(codelists, postLanguagesList)

    if (isDefined(formProperties)) {
      return formProperties.map(property => {
        const fieldName = property.get('fieldName')
        const propertyParams = stepParams.find(
          params => params.get('code') === fieldName,
          undefined,
          Map()
        )

        return inputs[fieldName]({
          passwordRef: this.passwordRef,
          countriesCodelist,
          languagesCodelist,
          propertyParams,
        })
      })
    }
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      stepsProgress,
      title,
      stepCode,
    } = this.props

    const titleText = stepCode === SU_MOBILE_CREDENTIALS_STEP_CODE
      ? <FormattedMessage {...messages.mobileCredentialsTitle} />
      : title

    return (
      <div className={getClasses()}>
        <div className={getClasses('container')}>

          <div className={getClasses('box')}>

            <h1 className={getClasses('title')}>
              {titleText}
            </h1>

            <ProgressBar stepsProgress={stepsProgress} />

            <Form
              formName={SU_FORM_NAME}
              onSubmit={this.handleExecuteStep}
              className={getClasses('form')}
              formOptions={{
                showRequirement: true,
                fieldsValidateOn: [
                  VALIDATE_ON.SUBMIT,
                ],
              }}
            >

              {this.renderStep()}

              <FormMessage
                className={getClasses('signup-alert')}
                formStatus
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

          </div>
        </div>
      </div>
    )
  }
}

export default decorate(
  injectRouter,
  injectCodelists([
    postLanguagesList,
  ]),
)(SignUpForm)
