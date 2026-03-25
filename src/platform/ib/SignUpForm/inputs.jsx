/* eslint-disable react/no-multi-comp */
import React from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Map, List, OrderedMap } from 'immutable'

import Input from '@leveris/library-input'
import Select from '@leveris/library-select'
import { validators } from '@leveris/library-form'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import Password from '@leveris/library-password'
import { AUTH_INPUT_NAMES } from '@leveris/library-common/constants/authentication'
import { mapCodelistToOptions } from '@leveris/library-utils/components'
import { FormattedMessage } from '@leveris/library-formatted-message'

import TermsAndConditionsFormInput from '../TermsAndConditionsFormInput'

import {
  BLOCK_NAME,
  FORM_INPUT_NAMES,
} from './constants'
import messages from './messages'

const FORM_INPUT_MAX_LENGTH = 100
const FORM_EMAIL_MAX_LENGTH = 90
const FORM_REFERRAL_CODE_MIN_LENGTH = 2
const FORM_REFERRAL_CODE_MAX_LENGTH = 12

/**
 * First name input element
 * @return {ReactElement}
 */
const FirstNameInput = () => (
  <Input
    inputName={FORM_INPUT_NAMES.FIRST_NAME}
    formOptions={{
      validationOptions: {
        required: true,
        requiredMessage: messages.nameRequiredValidationMessage,
      },
    }}
    validators={[
      validators.required(),
      validators.maxLength(FORM_INPUT_MAX_LENGTH),
    ]}
    validationClassName={`${BLOCK_NAME}__validation_first-name`}
    label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.FIRST_NAME}-label`]} />}
    modifiers={[ WIDTH_MODIFIER.FULL ]}
    inputClassName={`${BLOCK_NAME}__step_first-name`}
    key={FORM_INPUT_NAMES.FIRST_NAME}
    autoComplete="off"
    autoCapitalize="none"
    autoCorrect="off"
    autoFocus
  />
)

/**
 * Surname input element
 * @return {ReactElement}
 */
const SurnameInput = () => (
  <Input
    inputName={FORM_INPUT_NAMES.SURNAME}
    formOptions={{
      validationOptions: {
        required: true,
        requiredMessage: messages.surnameRequiredValidationMessage,
      },
    }}
    validators={[
      validators.required(),
      validators.maxLength(FORM_INPUT_MAX_LENGTH),
    ]}
    validationClassName={`${BLOCK_NAME}__validation_surname`}
    label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.SURNAME}-label`]} />}
    modifiers={[ WIDTH_MODIFIER.FULL ]}
    inputClassName={`${BLOCK_NAME}__step_surname`}
    key={FORM_INPUT_NAMES.SURNAME}
    autoComplete="off"
    autoCapitalize="none"
    autoCorrect="off"
  />
)

/**
 * Email input element
 * @return {ReactElement}
 */
const EmailInput = () => (
  <Input
    inputName={FORM_INPUT_NAMES.EMAIL}
    formOptions={{
      validationOptions: {
        required: true,
        requiredMessage: messages.emailFormatValidationMessage,
      },
    }}
    validators={[
      validators.required(),
      validators.isEmail(messages.emailFormatValidationMessage),
      validators.maxLength(FORM_EMAIL_MAX_LENGTH),
    ]}
    validationClassName={`${BLOCK_NAME}__validation_email`}
    label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.EMAIL}-label`]} />}
    modifiers={[ WIDTH_MODIFIER.FULL ]}
    inputClassName={`${BLOCK_NAME}__step_email`}
    key={FORM_INPUT_NAMES.EMAIL}
    autoComplete="off"
    autoCapitalize="none"
    autoCorrect="off"
  />
)

/**
 * Country input element
 * @param {Object} props
 * @param {ImmutablePropTypes.List} props.countriesCodelist
 * @return {ReactElement}
 */
const CountryInput = ({ countriesCodelist }) => {
  return (
    <Select
      inputName={FORM_INPUT_NAMES.COUNTRY}
      modifiers={Input.WIDTH_MODIFIER.FULL}
      inputClassName={`${BLOCK_NAME}__input-country`}
      options={mapCodelistToOptions(countriesCodelist.get('data', List()), false)}
      label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.COUNTRY}-label`]} />}
      key={FORM_INPUT_NAMES.COUNTRY}
      formOptions={{
        validationOptions: {
          required: true,
        },
      }}
      showNullOption
      nullOptionValue=""
      nullOptionMessage={messages[`${FORM_INPUT_NAMES.COUNTRY}-placeholder`]}
    />
  )
}

CountryInput.propTypes = {
  countriesCodelist: ImmutablePropTypes.map,
}

CountryInput.defaultProps = {
  countriesCodelist: Map(),
}

/**
 * Primary phone input element
 * @return {ReactElement}
 */
const PrimaryPhoneInput = () => (
  <Input
    inputName={FORM_INPUT_NAMES.PRIMARY_PHONE}
    formOptions={{
      validationOptions: {
        required: true,
      },
    }}
    validators={[
      validators.required(),
      validators.maxLength(FORM_INPUT_MAX_LENGTH),
    ]}
    validationClassName={`${BLOCK_NAME}__validation_primary-phone`}
    label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.PRIMARY_PHONE}-label`]} />}
    modifiers={[ WIDTH_MODIFIER.FULL ]}
    inputClassName={`${BLOCK_NAME}__step_primary-phone`}
    key={FORM_INPUT_NAMES.PRIMARY_PHONE}
    autoComplete="off"
    autoCapitalize="none"
    autoCorrect="off"
    autoFocus
  />
)

/**
 * Password input element
 * @param {Object} props
 * @param {PropTypes.func} props.passwordRef
 * @return {ReactElement}
 */
const PasswordInput = ({ passwordRef }) => (
  <Password
    inputName={FORM_INPUT_NAMES.PASSWORD}
    formOptions={{
      validationOptions: {
        required: true,
        requiredMessage: messages.passwordRequiredValidationMessage,
      },
      getValue: () => passwordRef.current.getValue(),
      incognito: true,
    }}
    validators={[
      validators.maxLength(FORM_INPUT_MAX_LENGTH),
    ]}
    validationClassName={`${BLOCK_NAME}__validation_password`}
    label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.PASSWORD}-label`]} />}
    modifiers={[ WIDTH_MODIFIER.FULL ]}
    inputClassName={`${BLOCK_NAME}__step_password`}
    key={AUTH_INPUT_NAMES.PASSWORD}
    autoComplete="off"
    autoCapitalize="none"
    autoCorrect="off"
    autoFocus
    ref={passwordRef}
  />
)

PasswordInput.propTypes = {
  passwordRef: ImmutablePropTypes.func,
}

PasswordInput.defaultProps = {
  passwordRef: undefined,
}

/**
 * Consents input component
 * @param {Object} props
 * @return {ReactElement}
 */
const ConsentsInput = ({ propertyParams }) => (
  <TermsAndConditionsFormInput
    key={FORM_INPUT_NAMES.CONSENTS}
    propertyParams={propertyParams}
  />
)

ConsentsInput.propTypes = {
  propertyParams: ImmutablePropTypes.map,
}

ConsentsInput.defaultProps = {
  propertyParams: Map(),
}

/**
 * Prefered language input element
 * @param {Object} props
 * @param {ImmutablePropTypes.List} props.languagesCodelist
 * @return {ReactElement}
 */
const LanguageInput = ({ languagesCodelist }) => {
  const defaultLanguage = languagesCodelist.find(
    language => language.get('isDefault') === 'true',
    undefined,
    Map()
  )
  return (
    <Select
      inputName={
        `TYPE-${FORM_INPUT_NAMES.PREFERRED_LANGUAGE}-${FORM_INPUT_NAMES.PREFERRED_LANGUAGE}`
      }
      modifiers={Input.WIDTH_MODIFIER.FULL}
      inputClassName={`${BLOCK_NAME}__input-prefered-language`}
      options={mapCodelistToOptions(languagesCodelist)}
      initialValue={defaultLanguage.get('code')}
      label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.PREFERRED_LANGUAGE}-label`]} />}
      key={FORM_INPUT_NAMES.PREFERRED_LANGUAGE}
      showNullOption
    />
  )
}

LanguageInput.propTypes = {
  languagesCodelist: ImmutablePropTypes.orderedMap,
}

LanguageInput.defaultProps = {
  languagesCodelist: OrderedMap(),
}

/**
 * Referral code input element
 * @return {ReactElement}
 */
const ReferralCodeInput = () => (
  <Input
    inputName={FORM_INPUT_NAMES.REFERRAL_CODE}
    validators={[
      validators.minLength(
        FORM_REFERRAL_CODE_MIN_LENGTH,
        messages.referralCodeFormatValidationMessage
      ),
      validators.maxLength(
        FORM_REFERRAL_CODE_MAX_LENGTH,
        messages.referralCodeFormatValidationMessage
      ),
      validators.validateByRegExp(
        '^[a-zA-Z0-9]+$',
        'g',
        messages.referralCodeFormatValidationMessage
      ),
    ]}
    validationClassName={`${BLOCK_NAME}__validation_referral-code`}
    label={<FormattedMessage {...messages[`${FORM_INPUT_NAMES.REFERRAL_CODE}-label`]} />}
    modifiers={[ WIDTH_MODIFIER.FULL ]}
    inputClassName={`${BLOCK_NAME}__step_referral-code`}
    key={FORM_INPUT_NAMES.REFERRAL_CODE}
  />
)

export default {
  [FORM_INPUT_NAMES.FIRST_NAME]: FirstNameInput,
  [FORM_INPUT_NAMES.SURNAME]: SurnameInput,
  [FORM_INPUT_NAMES.EMAIL]: EmailInput,
  [FORM_INPUT_NAMES.COUNTRY]: CountryInput,
  [FORM_INPUT_NAMES.PRIMARY_PHONE]: PrimaryPhoneInput,
  [FORM_INPUT_NAMES.PASSWORD]: PasswordInput,
  [FORM_INPUT_NAMES.CONSENTS]: ConsentsInput,
  [FORM_INPUT_NAMES.PREFERRED_LANGUAGE]: LanguageInput,
  [FORM_INPUT_NAMES.REFERRAL_CODE]: ReferralCodeInput,
}
