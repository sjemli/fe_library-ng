import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Map } from 'immutable'

import {
  updateInputValue,
  setFormNotSubmitting,
  removeForm,
} from '@leveris/form'

import GeneratedForm from '@leveris/library-generated-form'
import FormattedMessage from '@leveris/library-formatted-message'
import TabsStepper from '@leveris/library-ui-tabs-stepper'
import FooterButtons from '@leveris/library-footer-buttons'
import Tabs from '@leveris/library-tabs'
import ModalBox, { ModalBoxContainer } from '@leveris/library-ui-modal-box'

import { isFunction, isDefined } from '@leveris/library-utils/common'
import { isPlainObject } from '@leveris/library-utils/object'
import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'

import commonMessages from '@leveris/library-common/messages/common'

import {
  createFormBlueprint,
  getFormStatus,
  isValidFormField,
} from '@leveris/library-form/utils'

import {
  initStepper,
  setActiveStep,
  submitStep,
  resetStep,
  resetStepField,
  resetStepper,
} from './actions'
import {
  REDUCER_NAME,
} from './reducer'
import messages from './messages'
import StepperFooterButtons from './StepperFooterButtons'

const BLOCK_NAME = 'lib-ldb-stepper'
const bem = createBem(BLOCK_NAME)

/**
 * Default before render callback
 * @param {Array} arr - params for createFormBlueprint
 * @returns {Array}
 */
const defaultBeforeRender = arr => arr

/**
 * Stepper component
 *
 * Displays a "list" of available steps, for each step is defined a component which is rendered
 * under steps list when this step becomes active. User can navigate to previous steps by link.
 *
 * This component provides stepper object with stepper data and callbacks to the content component.
 * The content component is then responsible for calling the handler.
 *
 * If the step is not the last one, handler is next step handler (stores data for current step
 * and sets next as active), if the step is the last one then submit handler is provided.
 * This submit handler receieves all data from all steps as an array.
 */
export class Stepper extends Component {

  static propTypes = {
    setActiveStep: PropTypes.func.isRequired,
    updateInputValue: PropTypes.func.isRequired,
    setFormNotSubmitting: PropTypes.func.isRequired,
    submitStep: PropTypes.func.isRequired,
    resetStep: PropTypes.func.isRequired,
    resetStepField: PropTypes.func.isRequired,
    removeForm: PropTypes.func.isRequired,
    initStepper: PropTypes.func.isRequired,
    dispatch: PropTypes.func.isRequired,
    name: PropTypes.string.isRequired,
    currentStepIndex: PropTypes.number.isRequired,
    onCancel: PropTypes.func,
    onSubmit: PropTypes.func,
    resetStepper: PropTypes.func.isRequired,
    steps: PropTypes.array,
    submitText: PropTypes.node,
    submittingText: PropTypes.node,
    nextStepText: PropTypes.node,
    props: PropTypes.object,
    stepFormStatus: PropTypes.object,
    stepsData: ImmutablePropTypes.map,
    stepsProgressComponent: PropTypes.elementType,
    stepWrapperComponent: PropTypes.elementType,
    header: PropTypes.node,
    subheader: PropTypes.node,
    readOnly: PropTypes.bool,
    inModal: PropTypes.bool,
    keepStepValues: PropTypes.bool,
    hideSteps: PropTypes.bool,
    showDescriptionUnderStepTitle: PropTypes.bool,
  }

  static defaultProps = {
    currentStepIndex: 0,
    stepsProgressComponent: TabsStepper,
    stepWrapperComponent: 'div',
    readOnly: false,
    inModal: false,
    onCancel: () => {},
    onSubmit: () => {},
    steps: undefined,
    submitText: '',
    submittingText: '',
    nextStepText: '',
    props: undefined,
    stepsData: Map(),
    keepStepValues: false,
    stepFormStatus: {},
    hideSteps: false,
    header: undefined,
    subheader: undefined,
    showDescriptionUnderStepTitle: false,
  }

  /**
   * @constructor
  */
  constructor() {
    super(...arguments)

    this.handleSetStep = bindFunction(this.handleSetStep, this)
    this.handleSubmitStep = bindFunction(this.handleSubmitStep, this)
    this.state = {
      visitedSteps: [],
    }
  }

  /**
   * Init Stepper
   */
  componentDidMount() {
    const {
      initStepper,
      name,
      steps,
    } = this.props

    if (!name || !Array.isArray(steps)) {
      return
    }

    initStepper(name, steps)
  }

  /**
   * Updates inputs values using updateInputValue method when you need
   * to put some value into the input programmatically
   *
   * Use valuesToUpdate carefully because it can cause infinite loop due to
   * updating is in lifecycle method
   *
   * @param {Object} prevProps
   */
  componentDidUpdate(prevProps) {
    const {
      updateInputValue,
      currentStepIndex,
      steps,
      stepsData,
      stepFormStatus = {},
      props,
    } = this.props

    const {
      stepFormStatus: prevStepFormStatus = {},
    } = prevProps

    const {
      name,
      buildForm,
    } = steps[currentStepIndex]

    const fieldsValid = stepFormStatus.fieldsValid || {}
    const values = stepFormStatus.values || {}
    const prevValues = prevStepFormStatus.values || {}
    const stepData = stepsData.get(name, Map()).toJS()
    const { valuesToUpdate } = isFunction(buildForm)
      ? buildForm(stepFormStatus, stepData, props, stepsData)
      : {}

    if (isPlainObject(valuesToUpdate)) {
      Object.keys(valuesToUpdate).forEach(key => {
        const isFieldValid = fieldsValid[key] || false
        const isNewValue = values[key] !== valuesToUpdate[key] && values[key] === prevValues[key]

        if (isFieldValid && isNewValue) {
          updateInputValue(name, key, valuesToUpdate[key])
        }
      })
    }
  }

  /**
   * Remove step form on unmount
   */
  componentWillUnmount() {
    const {
      steps,
      removeForm,
      resetStepper,
      name,
    } = this.props

    steps.forEach(step => {
      removeForm(step.name)
    })
    resetStepper(name)
  }

  /**
   * Handle set step
   * @param {Number} stepId
   * @param {SyntheticEvent} [event]
   */
  handleSetStep(stepId, event) {
    const {
      currentStepIndex,
      setActiveStep,
      name,
      keepStepValues,
      stepFormStatus,
      submitStep,
    } = this.props

    if (event) {
      event.stopPropagation()
      event.preventDefault()
    }

    if (stepId === currentStepIndex) {
      return
    }

    if (stepId >= 0 && stepId < this.getSteps().length) {
      if (keepStepValues) {
        const steps = this.getSteps()
        const currentStep = steps[currentStepIndex]

        submitStep(name, currentStep.name, stepFormStatus.values)
      }

      this.addVisitedStep()

      setActiveStep(name, stepId)
    }
  }

  /**
   * Handle submit step
   * @param {Object} stepFormData
   * @param {string} formName
   */
  handleSubmitStep(stepFormData, formName) {
    const {
      currentStepIndex,
      name,
      submitStep,
      setFormNotSubmitting,
      stepsData,
      resetStep,
      resetStepField,
      setActiveStep,
      onSubmit,
      props,
    } = this.props

    const steps = this.getSteps()

    const isLastStep = currentStepIndex === steps.length - 1
    const currentStep = steps[currentStepIndex]

    if (!currentStep) {
      return
    }

    const {
      onBeforeSubmit,
      submitValidation,
    } = currentStep

    const data = onBeforeSubmit
      ? onBeforeSubmit(stepFormData, stepsData, {
        resetStepField,
        resetStep,
      }, props)
      : stepFormData

    submitStep(name, formName, data)

    if (isLastStep) {
      onSubmit(
        stepsData.set(formName, data).toJS(),
        name
      )
      // get all data and submit
    } else {
      // store current step form
      if (submitValidation) {
        this.props.dispatch(
          submitValidation(
            stepFormData,
            data,
            formName,
          )
        ).then(() => {
          this.addVisitedStep()
          setActiveStep(name, currentStepIndex + 1)
        })
      } else {
        this.addVisitedStep()
        setActiveStep(name, currentStepIndex + 1)
        setFormNotSubmitting(formName)
      }
    }
  }

  /**
   * Get stepper props
   * @param {Object} currentStep
   * @return {Object}
   */
  getStepperProps(currentStep) {
    const {
      currentStepIndex,
      setActiveStep,
      submitStep,
      resetStepField,
      resetStep,
      stepsData,
      name,
      steps,
      onCancel,
    } = this.props

    return ({
      currentStepIndex,
      currentStep,
      setActiveStep,
      submitStep,
      resetStepField,
      resetStep,
      stepsData,
      name,
      steps,
      onCancel,
    })

  }

  /**
   * Add a step to visited steps array
   */
  addVisitedStep() {
    const {
      currentStepIndex,
      stepFormStatus,
    } = this.props
    const {
      visitedSteps,
    } = this.state

    if (visitedSteps.indexOf(currentStepIndex) === -1 && stepFormStatus.dirty) {
      this.setState({
        visitedSteps: visitedSteps.concat([currentStepIndex]),
      })
    }
  }

  /**
   * Disable fields for read only mode
   * @param {Array} fields
   * @return {Array}
   */
  disableFieldsInReadOnly(fields) {
    const { readOnly } = this.props

    if (!readOnly) {
      return fields
    }

    return fields.map(field => ({
      ...field,
      disabled: true,
    }))
  }

  /**
   * Merges generated form with stepper props based on
   * current state of the Stepper
   * @param {string} name
   * @param {Obejct} form
   * @param {boolean} isFirstStep
   * @param {boolean} isLastStep
   * @returns {Object}
   */
  mergeFormWithProps(name, form, isFirstStep, isLastStep) {
    const {
      readOnly,
      submitText: submitTextProp,
      submittingText: submittingTextProp,
      nextStepText,
      inModal,
      currentStepIndex,
    } = this.props

    const fields = this.disableFieldsInReadOnly(
      form.fields.filter(isValidFormField)
    )

    const {
      className: formSubmitClassName,
      ...formSubmitProps
    } = form.submit || {}

    const formFooterButtonsProps = form.footerButtonProps || {}

    const submitText = readOnly
      ? <FormattedMessage {...commonMessages.close} />
      : isLastStep
        ? submitTextProp
        : (nextStepText || <FormattedMessage {...messages.nextStep} />)

    const submittingText = isLastStep
      ? submittingTextProp
      : (nextStepText || <FormattedMessage {...messages.nextStep} />)

    const enableOnFormDirty = this.state.visitedSteps.indexOf(currentStepIndex) === -1
      ? !readOnly
      : false

    const confirmButtonProps = {
      type: readOnly
        ? 'button'
        : 'submit',
      enableOnFormDirty,
      ...(formSubmitProps.confirmButtonProps || {}),
    }

    return {
      ...form,
      formName: name,
      fields,
      submit: {
        submitText,
        submittingText,
        confirmButtonProps,
        className: composeClassName(
          bem('stepper-buttons'),
          formSubmitClassName,
        ),
        footerButtons: inModal
          ? StepperFooterButtons
          : FooterButtons,
        footerButtonProps: {
          hideCancelButton: readOnly,
          ...formFooterButtonsProps,
        },
        ...formSubmitProps,
      },
    }
  }

  /**
   * Returns object with form, initial values and form options.
   * If there is static form, use that one. If buildForm function is provided,
   * return it's output. Form data are merged with props and values based on current
   * Stepper state
   *
   * @param {string} name - current step name
   * @param {object} [staticForm] - step's static form (if defined)
   * @param {function} [buildForm] - step's build form function (if defined)
   * @param {boolean} isFirstStep
   * @param {boolean} isLastStep
   * @return {Object}
   */
  getForm(name, staticForm, buildForm, isFirstStep, isLastStep) {
    const {
      readOnly,
      stepsData = Map(),
      onCancel,
      stepFormStatus,
      props,
    } = this.props

    const currentStepData = stepsData.get(name, Map()).toJS()

    const formCallbacks = {
      onSubmit: readOnly
        ? undefined
        : this.handleSubmitStep,
      submitClick: readOnly
        ? onCancel
        : undefined,
      onCancel,
    }

    if (staticForm) {
      return {
        form: this.mergeFormWithProps(name, staticForm, isFirstStep, isLastStep),
        initialValues: currentStepData,
        formCallbacks,
      }
    }

    if (isFunction(buildForm)) {
      const {
        form,
        initialValues,
        formOptions,
      } = buildForm(stepFormStatus, currentStepData, props, stepsData)

      return {
        form: this.mergeFormWithProps(name, form, isFirstStep, isLastStep),
        formCallbacks,
        initialValues,
        formOptions,
      }
    }

    return {}
  }

  /**
   * Get steps with updated onClick handler
   * @returns {Array.<Object>}
   */
  getSteps() {
    const {
      steps,
      currentStepIndex,
      stepsData,
      stepFormStatus,
      props,
    } = this.props

    if (!Array.isArray(steps)) {
      return []
    }

    return steps
      .filter(step => {
        if (isFunction(step.shouldSkipStep)) {
          return step.shouldSkipStep(stepFormStatus, stepsData, props) === false
        }

        return true
      })
      .map((step, index) => {
        const isPrev = index < currentStepIndex
        const onClick = isPrev
          ? bindFunction(this.handleSetStep, this, index)
          : undefined

        return {
          ...step,
          onClick,
        }
      })
  }

  /**
   * Renders steps component
   * @param {number} currentStepIndex
   * @returns {ReactElement}
   */
  renderSteps(currentStepIndex) {
    const {
      stepsProgressComponent: StepsProgress,
      readOnly,
      name,
      setActiveStep,
      showDescriptionUnderStepTitle,
      header,
      subheader,
    } = this.props

    const steps = this.getSteps()

    if (readOnly) {
      const tabs = steps.map((step, index) => ({
        id: `tab-${step.name}`,
        label: step.title,
        className: bem('tab', step.name),
        default: index === currentStepIndex,
        payload: index,
      }))

      return (
        <Tabs
          name={`stepper-tabs-${name}`}
          tabs={tabs}
          className={bem('tabs')}
          onSelect={(id, payload) => {
            setActiveStep(name, payload)
          }}
        />
      )
    }

    return (
      <StepsProgress
        steps={steps}
        header={header}
        subheader={subheader}
        currentStepIndex={currentStepIndex}
        showDescriptionUnderStepTitle={showDescriptionUnderStepTitle}
      />
    )
  }

  /**
   * Render step content
   * @param {Objec} currentStep
   * @param {Object} stepperState
   * @returns {ReactElement}
   */
  renderStepContent(currentStep, stepperState) {
    const {
      name,
      buildForm,
      form: staticForm,
      stepComponent: StepComponent,
      stepComponentProps = {},
      title,
    } = currentStep

    let content = undefined

    if (staticForm || buildForm) {
      content = this.renderGeneratedForm(name, staticForm, buildForm, currentStep, stepperState)
    } else if (StepComponent) {
      const {
        props,
      } = this.props

      content = (
        <StepComponent
          {...stepComponentProps}
          props={props}
          stepper={this.getStepperProps(currentStep)}
        />
      )
    }

    return (
      <>
        <ModalBoxContainer>
          <ModalBox><h2>{title}</h2></ModalBox>
        </ModalBoxContainer>
        {content}
      </>
    )
  }

  /**
   * Render generated form (default stepper usage)
   * @param {string} name
   * @param {Object} staticForm
   * @param {function} buildForm
   * @param {Object} currentStep
   * @param {Object} stepperState
   * @returns {ReactElement}
   */
  renderGeneratedForm(name, staticForm, buildForm, currentStep, stepperState) {
    const {
      beforeRender = defaultBeforeRender,
      stepComponent: StepComponent,
      stepComponentProps = {},
    } = currentStep

    const {
      isFirstStep,
      isLastStep,
    } = stepperState

    const {
      form,
      formCallbacks,
      initialValues,
      formOptions,
    } = this.getForm(name, staticForm, buildForm, isFirstStep, isLastStep)

    if (!form) {
      return false
    }

    const {
      props,
      stepFormStatus,
      stepsData,
    } = this.props

    const bluePrintArgs = [
      form,
      formCallbacks,
      initialValues,
      formOptions,
    ]

    const formBlueprint = createFormBlueprint(
      ...(
        isFunction(beforeRender)
          ? beforeRender(bluePrintArgs, stepperState, props, stepFormStatus)
          : bluePrintArgs
      )
    )

    if (StepComponent) {
      return (
        <StepComponent
          blueprint={formBlueprint}
          props={props}
          stepsData={stepsData}
          {...stepComponentProps}
          stepper={this.getStepperProps(currentStep)}
        />
      )
    }

    return (
      <GeneratedForm
        blueprint={formBlueprint}
        keepForm
      />
    )
  }

  /**
   * Renders component
   * @returns {ReactElement}
   */
  render() {
    const {
      currentStepIndex,
      hideSteps,
      showDescriptionUnderStepTitle,
      stepsProgressComponent,
      stepWrapperComponent: StepWrapperComponent,
    } = this.props

    const steps = this.getSteps()

    const currentStep = steps[currentStepIndex] || {}
    const description = currentStep.description

    if (!currentStep) {
      return false
    }

    const isFirstStep = currentStepIndex === 0
    const isLastStep = currentStepIndex === steps.length - 1

    const stepperState = {
      name,
      isFirstStep,
      isLastStep,
      currentStepIndex,
    }

    const layoutModifier = stepsProgressComponent.LAYOUT_TYPE

    return (
      <div className={bem('', layoutModifier)}>
        {hideSteps === false && this.renderSteps(currentStepIndex)}

        <StepWrapperComponent className={bem('content')}>
          {showDescriptionUnderStepTitle === false && isDefined(description) && (
            <div className={bem('description')}>
              {description}
            </div>
          )}
          {this.renderStepContent(currentStep, stepperState)}
        </StepWrapperComponent>
      </div>
    )
  }
}

/**
 * Map redux state to props
 * @param {Object} state
 * @param {Object} ownProps
 * @return {Object}
 */
const mapStateToProps = (state, ownProps) => {
  const steppersState = state.library[REDUCER_NAME]

  const stepperState = steppersState.get(ownProps.name, Map())
  const currentStepIndex = stepperState.get('currentStepIndex', 0)

  const step = ownProps.steps[currentStepIndex] || {}
  const stepFormStatus = step.name
    ? getFormStatus(state, step.name)
    : {}

  return {
    currentStepIndex,
    stepFormName: step.name,
    stepFormStatus,
    stepsData: stepperState.get('stepsData', Map()),
  }
}

const mapDispatchToProps = {
  initStepper,
  setActiveStep,
  submitStep,
  updateInputValue,
  setFormNotSubmitting,
  resetStep,
  resetStepField,
  resetStepper,
  removeForm,
  dispatch: action => action,
}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(Stepper)
