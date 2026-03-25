import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import {
  Form,
  Subform,
  isValidFormField,
  renderSubmit,
  renderSubmitButtons,
} from '@leveris/form'
import FormMessage from '@leveris/library-form-message'
import ModalFooterButtons from '@leveris/library-ui-modal-footer-buttons'
import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'

import {
  renderInputField,
} from './utils'

/**
 * Generated form component
 */
export class GeneratedForm extends Component {

  static propTypes = {
    blueprint: PropTypes.object,
    inModal: PropTypes.bool,
    subform: PropTypes.bool,
    keepForm: PropTypes.bool,
    hideFooterButtons: PropTypes.bool,
  }

  static defaultProps = {
    blueprint: {},
    inModal: false,
    subform: false,
    keepForm: false,
    hideFooterButtons: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.inputNames = {}
    this.renderSubmit = bindFunction(this.renderSubmit, this)
    this.renderForm = bindFunction(this.renderForm, this)
    this.renderSubform = bindFunction(this.renderSubform, this)
  }

  /**
   * Render input fields
   * @param {Array} fields
   * @returns {Array.<ReactElement>}
   */
  renderFields(fields) {
    return fields
      .filter(isValidFormField)
      .map(renderInputField)
  }

  /**
   * Generate form
   * @returns {ReactElement}
   */
  renderForm() {
    const {
      blueprint = {},
      keepForm,
      className,
      children,
      hideFooterButtons,
    } = this.props

    const {
      formName = 'generatedForm',
      title,
      validators,
      inline,
      onSubmit,
      formMessage,
      showFormMessageForFieldErrors,
      fields = [],
      formOptions = {},
      onChange,
    } = blueprint

    const classes = composeClassName(
      inline ? 'inputs_inline' : '',
      className,
    )

    return (
      <Fragment>
        {title &&
          <h2>{title}</h2>
        }

        <Form
          formName={formName}
          onSubmit={onSubmit}
          onChange={onChange}
          className={classes}
          formOptions={{
            validators,
            ...formOptions,
          }}
          keepForm={keepForm}
        >
          {children || this.renderFields(fields)}

          {(validators || formMessage) &&
            <FormMessage
              formStatus
              showForFieldErrors={showFormMessageForFieldErrors}
            />
          }

          {hideFooterButtons === false && this.renderFooterButtons()}

        </Form>
      </Fragment>
    )
  }

  /**
   * Render footer buttons
   * @returns {ReactElement}
   */
  renderFooterButtons() {
    const {
      blueprint: {
        onCancel,
        submitClick,
        submit = {},
      } = {},
      inModal,
    } = this.props

    if (!inModal) {
      return renderSubmit(submit, onCancel, submitClick)
    }

    return renderSubmitButtons(submit, onCancel, submitClick, ModalFooterButtons)
  }

  /**
   * Generate subform
   * @returns {ReactElement}
   */
  renderSubform() {
    const {
      blueprint = {},
      children,
    } = this.props

    const {
      inline,
      fields = [],
    } = blueprint

    return (
      <Subform
        className={inline ? 'inputs_inline' : ''}
      >
        {children || this.renderFields(fields)}
      </Subform>
    )

  }

  /**
   * Render form
   *
   * @returns {ReactElement}
   */
  render() {
    const renderer = this.props.subform
      ? this.renderSubform
      : this.renderForm

    return (
      <div className="generated-form">
        {renderer()}
      </div>
    )
  }

}

export default GeneratedForm
