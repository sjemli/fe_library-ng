import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Map } from 'immutable'

import {
  isDefined,
} from './common'

export const FORM_REDUCER_LOCATION = 'library.form'

/**
 * @param {ReactElement} formRef - reference to the form component
 */
export const submitForm = formRef => {
  if (formRef) {
    // we need to postpone form submit to next tick
    // so the referenced component gets updated and binded to new values
    setTimeout(() => {
      formRef.wrappedInstance.submitForm()
    }, 0)
  }
}

/**
 * Get form state from redux state
 * @param {Object} state - redux store's state
 * @returns {*} = return undefied if not found
 */
export const getFormState = state => {
  const reducerParts = FORM_REDUCER_LOCATION.split('.')

  return reducerParts.reduce((state, part) => {
    if (isDefined(state) && isDefined(state[part])) {
      return state[part]
    }
    return undefined
  }, state)
}

/**
 * Get form input field value from state
 * @param {Object} state - redux store's state
 * @param {string} formName  - form name
 * @param {string} fieldName - field name
 * @returns {*} - undefined in not find
 */
export const getFormFieldValue = (state, formName, fieldName) => {
  const formState = (getFormState(state) || Map())

  return formState.getIn(['forms', formName, 'fields', fieldName, 'value'])
}

/**
 * Get form status from state
 * @param {Object} state - redux store's state
 * @param {string} formName - form name
 * @returns {Object|undefined}
 */
export const getFormStatus = (state, formName) => {
  const formState = (getFormState(state) || Map())

  const formProps = formState.getIn(['forms', formName])

  if (isDefined(formProps)) {
    const formErrors = formProps.get('error')

    return {
      error: formErrors ? formErrors.toJS() : false,
      valid: formProps.get('valid'),
      dirty: formProps.get('dirty'),
      touched: formProps.get('touched'),
      submitting: formProps.get('submitting'),
      values: formProps.get('fields').map(field => field.get('value')).toJS(),
      fieldsValid: formProps.get('fields').map(
        // get('error', false) will return false only and only then when error key doesn't exist
        // when the error property exists no matter what the value is, it retruns the value
        // so comapring simply to false isn't enough
        field => !field.get('error')
      ).toJS(),
      formName: formProps.formName,
    }
  }

  return
}

/**
 * Get form field names
 * @param {Object} state - redux store's state
 * @param {string} formName - form name
 * @returns {Array}
 */
export const getFormInputNames = (state, formName) => {
  const formState = (getFormState(state) || Map())

  return formState.getIn(['forms', formName, 'fields'], Map())
    .map(field => field.get('inputName', ''))
    .toArray()
}

export default WrappedComponent => {

  /**
   * Decorator adding cotext form values to props
   */
  class ReducerLocationInjector extends Component {

    static propTypes = {
      formOptions: PropTypes.object,
    }

    static defaultProps = {
      formOptions: {},
    }

    /**
     * Render component
     * @returns {ReactElement}
     */
    render() {
      const {
        formOptions = {},
        ...props
      } = this.props

      return (
        <WrappedComponent
          formOptions={{
            reducerLocation: FORM_REDUCER_LOCATION,
            ...formOptions,
          }}
          {...props}
        />
      )
    }
  }

  return ReducerLocationInjector
}
