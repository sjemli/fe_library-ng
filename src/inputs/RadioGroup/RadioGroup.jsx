import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { RADIO_OPTIONS } from '@leveris/library-common/constants/input'

import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'

import {
  setLocalId,
  handleInputEvents,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'
import ValidationMessage from '@leveris/library-validation-message'

const BLOCK_NAME = 'radio-group'
const bem = createBem(BLOCK_NAME)

/**
 * Create observer
 * @return {Object}
 */
const createObserver = () => {
  let listeners = []

  return {
    subscribe(listener) {
      return listeners.push(listener)
    },
    unsubscribe(listener) {
      listeners = listeners.filter(l => listener !== l)
    },
    publish(value) {
      listeners.forEach(listener => listener(value))
    },
  }
}

/**
 * Basic radio component
 */
export default class RadioGroup extends Component {

  static RADIO_OPTIONS = RADIO_OPTIONS

  static propTypes = {
    formProps: PropTypes.object,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    validationClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    initialValue: PropTypes.string,
    inputName: PropTypes.string.isRequired,
    option: PropTypes.oneOf(Object.values(RADIO_OPTIONS)),
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
  }

  static childContextTypes = {
    handleChildEvent: PropTypes.func,
    radioGroupName: PropTypes.string,
    radioGroupObserver: PropTypes.object,
    radioOption: PropTypes.oneOf(Object.values(RADIO_OPTIONS)),
  }

  static defaultProps = {
    formProps: {},
    label: '',
    option: RADIO_OPTIONS.SIMPLE,
    secondaryLabel: '',
    validationClassName: '',
    noValidation: false,
    initialValue: undefined,
    modifiers: [],
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    this.node = null
    this.observer = createObserver()
    this.handleInputEvents = bindFunction(handleInputEvents, this, this)
  }

  /**
   * Define child context for radios
   * @returns {Object}
   */
  getChildContext() {
    const {
      inputName,
      option,
    } = this.props

    return {
      handleChildEvent: this.handleInputEvents,
      radioGroupObserver: this.observer,
      radioGroupName: inputName,
      radioOption: option,
    }
  }

  /**
   * Propagate value on mount to radios
   */
  componentDidMount() {
    this.publishValue(this.props.initialValue)
  }

  /**
   * Propagate value on when changed
   * @param {Object} prevProps
   */
  componentDidUpdate(prevProps) {
    if (this.props.formProps && prevProps.formProps.value !== this.props.formProps.value) {
      this.publishValue(this.props.formProps.value)
    }
  }

  /**
   * Publish value
   * @param {string} value
   */
  publishValue(value) {
    this.observer.publish(value)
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
      option,
      children,
      modifiers,
    } = this.props

    const {
      error,
      requirement,
      valid = true,
    } = formProps

    const classNameProps = {
      ...this.props,
      modifiers: [
        bem(null, option),
        ...modifiers,
      ],
    }

    const {
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
    } = composeClassNames(classNameProps, BLOCK_NAME)

    return (
      <div className={groupFullClassName}>
        {(label || secondaryLabel) &&
          <div className={bem('label-container')}>
            <label
              className={labelFullClassName}
            >
              <span className={`${BLOCK_NAME}__requirement`}>
                {requirement}
              </span>
              {label}
            </label>

            <label className={secondaryLabelFullClassName}>
              {secondaryLabel}
            </label>
          </div>
        }
        <div className={bem('options', option)}>
          {children}
        </div>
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
