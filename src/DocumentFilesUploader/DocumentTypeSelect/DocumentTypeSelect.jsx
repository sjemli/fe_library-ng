import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import FormattedMessage from '@leveris/library-formatted-message'
import Form from '@leveris/form'
import Button from '@leveris/library-button'
import Radio from '@leveris/library-radio'
import RadioGroup from '@leveris/library-radio-group'
import { createBem } from '@leveris/library-utils/bem'
import { isEmptyString } from '@leveris/library-utils/common'

import {
  LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES,
} from '../constants'
import { documentTypesPropType } from '../propTypes'
import messages from './messages'

const FORM_NAME = 'LIB_DOCUMENT_TYPE_SELECT_FORM'
const BLOCK_NAME = 'lib-document-type-select-form'
const bem = createBem(BLOCK_NAME)

/**
 * Party details widget content
 */
export default class DocumentTypeSelect extends Component {

  static propTypes = {
    onDocumentTypeSelect: PropTypes.func.isRequired,
    documentTypes: documentTypesPropType,
    description: PropTypes.node,
    selectLabel: PropTypes.node,
  }

  static defaultProps = {
    documentTypes: undefined,
    description: undefined,
    selectLabel: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleFormSubmit = bindFunction(this.handleFormSubmit, this)
  }

  /**
  * Handle submit
  *
  * @param  {Object} formValues
  */
  handleFormSubmit(formValues) {
    if (formValues.documentTypeKey) {
      this.props.onDocumentTypeSelect(formValues.documentTypeKey)
    }
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      documentTypes,
      description,
      selectLabel,
    } = this.props

    return (
      <Form
        formName={FORM_NAME}
        className={bem()}
        onSubmit={this.handleFormSubmit}
      >
        <div className={bem('description')}>
          {description}
        </div>
        <RadioGroup
          inputName="documentTypeKey"
          label={selectLabel}
          groupClassName={bem('select')}
          formOptions={{
            validationOptions: {
              required: true,
            },
          }}
        >
          {documentTypes.map(docType => {
            const code = docType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.CODE)
            const label = !isEmptyString(docType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.LABEL))
              ?  docType.get(LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.LABEL)
              : code

            return (
              <Radio
                key={code}
                value={code}
                label={label}
                option={Radio.RADIO_OPTIONS.BUTTON}
              />
            )
          }).toJS()}
        </RadioGroup>
        <Button
          type="submit"
          enableOnFormDirty
          formStatus
        >
          <FormattedMessage {...messages.next} />
        </Button>
      </Form>
    )
  }
}
