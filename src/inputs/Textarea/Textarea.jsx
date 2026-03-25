import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import ValidationMessage from '@leveris/library-validation-message'
import { bindFunction } from '@leveris/library-utils/errors'
import { filterInputProps } from '@leveris/library-utils/props'
import { createBem } from '@leveris/library-utils/bem'
import {
  hasValue,
  setLocalId,
  handleInputEvents,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'

import messages from './messages'

const BLOCK_NAME = 'textarea'
const bem = createBem(BLOCK_NAME)

/**
 * Textarea input component
 */
export class Textarea extends Component {

  static WIDTH_MODIFIER = WIDTH_MODIFIER;

  static propTypes = {
    formProps: PropTypes.object,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    value: PropTypes.any,
    showCounter: PropTypes.bool,
    counterLimit: PropTypes.number,
  }

  static defaultProps = {
    formProps: {},
    label: undefined,
    secondaryLabel: undefined,
    inputClassName: '',
    labelClassName: '',
    secondaryLabelClassName: '',
    groupClassName: '',
    validationClassName: '',
    noValidation: false,
    modifiers: '',
    value: undefined,
    showCounter: false,
    counterLimit: 200,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    this.inputNode = createRef()
    this.handleInputEvents = bindFunction(handleInputEvents, this, this)
    this.handleChange = bindFunction(this.handleChange, this)

    this.state = {
      count: 0,
    }
  }

  /**
   * getDerivedStateFromProps handler
   *
   * @param {Object} props
   * @returns {Object}
   */
  static getDerivedStateFromProps(props) {
    const fieldValue = Textarea.getValue(props)
    const count = (fieldValue || '').length
    return {
      count,
    }
  }

  /**
   * Extract field value from props
   *
   * @param {Object} props
   * @returns {string}
   */
  static getValue(props) {
    const {
      formProps: { value: formValue } = {},
      formProps,
      value,
    } = props

    const hasFormProps = Object.keys(formProps).length

    const fieldValue = hasValue(value)
      ? value
      : hasValue(formValue)
        ? formValue
        : hasFormProps
          ? '' : void 0

    return fieldValue
  }

  /**
   * Change handler
   */
  handleChange() {
    this.handleInputEvents(...arguments)
  }

  /**
   * Render character limit counter
   *
   * @returns {ReactElement}
   */
  renderCounter() {
    const {
      counterLimit,
    } = this.props

    const overLimit = this.state.count - counterLimit
    const isOverLimit = overLimit > 0

    const charactersLeft = isOverLimit
      ? 0
      : Math.abs(overLimit)
    const separator = isOverLimit
      ? <FormattedMessage {...messages.separator} />
      : ''
    const overLimitText = isOverLimit
      ? (
        <FormattedMessage
          {...messages.overLimit}
          values={{ overLimit }}
          tagName="span"
          className={bem('over-limit')}
        />
      )
      : ''

    return (
      <div className={bem('counter')}>
        <FormattedMessage
          {...messages.charactersLeft}
          values={{
            charactersLeft,
            separator,
            overLimitText,
          }}
          tagName="span"
        />
      </div>
    )
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps = {},
      label,
      secondaryLabel,
      validationClassName,
      noValidation,
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      modifiers,
      showCounter,
      ...props
    } = this.props

    const {
      error,
      requirement,
      valid = true,
    } = formProps

    const fieldValue = Textarea.getValue(this.props)

    const classNamesProps = {
      formProps,
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      noValidation,
      modifiers,
    }

    const {
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, BLOCK_NAME)

    const filteredProps = filterInputProps(props)

    return (
      <div className={groupFullClassName}>
        {(label || secondaryLabel) &&
          <div className={bem('label-container')}>
            <label className={labelFullClassName}>
              <span className={bem('requirement')}>
                {requirement}
              </span>
              {label}
            </label>

            <label className={secondaryLabelFullClassName}>
              {secondaryLabel}
            </label>
          </div>
        }

        <textarea
          {...filteredProps}
          className={inputFullClassName}
          onChange={this.handleChange}
          onFocus={this.handleInputEvents}
          onBlur={this.handleInputEvents}
          value={fieldValue}
          ref={this.inputNode}
        />

        {showCounter && this.renderCounter()}

        <div className={bem('validation-container')}>
          {!noValidation &&
            <ValidationMessage
              show={!valid}
              error={error}
              className={validationClassName}
            />
          }
        </div>
      </div>
    )
  }
}

export default Textarea
