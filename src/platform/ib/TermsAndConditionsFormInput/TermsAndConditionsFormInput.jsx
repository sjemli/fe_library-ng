/* eslint-disable react/no-multi-comp */
import React, { useEffect } from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { List, Map } from 'immutable'

import { validators } from '@leveris/form'

import { createBem } from '@leveris/library-utils/bem'
import {
  generateActionStructure,
  useCallbackDispatchAction,
  useSelector,
} from '@leveris/library-utils/hooks'
import Select from '@leveris/library-select'
import ConnectedField from '@leveris/library-connected-field'
import { isAuthenticated } from '@leveris/platform-auth'
import LoadStatus from '@leveris/library-load-status'

import {
  searchConsentsPrivate,
  searchConsentsPublic,
} from './actions'
import selectors from './selectors'
import messages from './messages'
import {
  CONSENT_PROPS,
  DEFAULT_VALUES,
  DEFAULT_VALUE_OPTIONS,
  VALUES,
  INITIAL_VALUES,
  STEP_PARAM_PROPS,
} from './constants'

const BLOCK_NAME = 'sign-up-tac-form-input'
const bem = createBem(BLOCK_NAME)

/**
   * Render consents
   * @param {Immutable.list} consents
   * @param {string} code
   * @returns {Immutable.list}
   */
const renderConsents = (consents, code) => consents.map(consent => (<ConnectedField
  inputComponent={Select}
  key={consent.get(CONSENT_PROPS.CODE)}
  label={consent.get(CONSENT_PROPS.NAME)}
  secondaryLabel={consent.get(CONSENT_PROPS.DESCRIPTION)}
  inputName={`TYPE-${code}-${consent.get(CONSENT_PROPS.ID_CONSENT_DEFINITION)}`}
  options={DEFAULT_VALUE_OPTIONS}
  initialValue={INITIAL_VALUES[consent.get(CONSENT_PROPS.DEFAULT_VALUE)]}
  modifiers={[Select.WIDTH_MODIFIER.M]}
  groupClassName={bem(
    consent.get(CONSENT_PROPS.REQUIRED_FOR_CUSTOMER)
      ? 'required'
      : 'optional',
    consent.get(CONSENT_PROPS.CODE)
  )}
  formOptions={{
    validationOptions: {
      required: true,
    },
    showRequirement: true,
    validators: [
      consent.get(CONSENT_PROPS.REQUIRED_FOR_CUSTOMER)
        ? validators.validateWith(
          value => value === VALUES.YES,
          undefined,
          undefined,
          messages.consentRequired,
        )
        : validators.validateWith(
          value => value !== DEFAULT_VALUES.OPT_IN,
          undefined,
          undefined,
          messages.valueRequired,
        ),
    ],
  }}
/>))

/**
 * Consent administration
 * @param {Object} props
 * @return {ReactElement}
 */
export const TermsAndConditionsFormInput = ({ propertyParams }) => {
  const code = propertyParams.get(STEP_PARAM_PROPS.CODE)
  const stringList = propertyParams.get(STEP_PARAM_PROPS.STRING_LIST)
  const {
    searchApiStateObject = {},
    batchGetApiStateObject = {},
    consents = List(),
  } = useSelector(selectors)
  const searchConsentsPrivateAction = generateActionStructure(searchConsentsPrivate, stringList)
  const searchConsentsPublicAction = generateActionStructure(searchConsentsPublic, stringList)
  const searchPrivateAction = useCallbackDispatchAction(searchConsentsPrivateAction)
  const searchPublicAction = useCallbackDispatchAction(searchConsentsPublicAction)

  useEffect(() => {
    if (isAuthenticated()) {
      searchPrivateAction()
    } else {
      searchPublicAction()
    }
    return

  }, [searchPrivateAction, searchPublicAction])

  return ((searchApiStateObject.loaded === true && batchGetApiStateObject.loaded === true)
    ? renderConsents(consents, code)
    : <LoadStatus
      loading={searchApiStateObject.requesting || batchGetApiStateObject.requesting}
      error={searchApiStateObject.error || batchGetApiStateObject.error}
    />
  )
}

TermsAndConditionsFormInput.propTypes = {
  propertyParams: ImmutablePropTypes.map,
}

TermsAndConditionsFormInput.defaultProps = {
  propertyParams: Map(),
}

export default TermsAndConditionsFormInput
