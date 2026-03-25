import React from 'react'
import { Iterable, List, Map } from 'immutable'

import Radio from '@leveris/library-radio'
import FormattedMessage from '@leveris/library-formatted-message'
import { isDefined } from '@leveris/library-utils/common'
import { DATE_FORMAT } from '@leveris/library-common/constants/general'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'
import commonMessages from '@leveris/library-common/messages/common'
import { fieldTypes } from '@leveris/library-generated-form'

import {
  SP_FORM_ATTRS,
  SP_FORM_FIELD_ITEM,
  SP_VALIDATOR_TYPE,
  SP_TYPE_ITEM,
  BANK_CODE,
  BANK_CODE_MAX_LENGTH,
  FORM_ORDER,
  PAYEE_TYPES,
  PAYEE_TYPE_INPUT_NAME,
} from './constants'

import messages from './messages'

/* eslint-disable react/no-multi-comp */
/**
  * Getter for item type
  *
  * @param {string} itemType
  * @return {string}
  */
const getItemType = itemType => {
  switch (itemType) {
    case SP_TYPE_ITEM.INPUT:
      return 'input'
    case SP_TYPE_ITEM.SELECT:
      return 'select'
    case SP_TYPE_ITEM.MONEY:
      return 'money'
    case SP_TYPE_ITEM.DATE_PICKER:
      return 'datePicker'
    default:
      return ''
  }
}

/**
 * Get secondary form auxiliary name (necessary for correct form field identification)
 *
 * @param {string} originalName Original form input name
 * @return {string}
 */
const getSecondaryFormAuxFieldName = originalName => {
  return `${originalName}_${FORM_ORDER.SECONDARY}`
}

/**
 * Get original form input names for secodary form
 *
 * @param {Object} formdata
 * @return {Object}
 */
export const getOriginalFormFieldsNames = formdata => {
  const formInputs = {}
  for (const [key, value]
    of Object.entries(formdata)) {
    if (key.indexOf(`_${FORM_ORDER.SECONDARY}`) > 0) {
      formInputs[key.substring(0, key.indexOf('_'))] = value
    } else {
      formInputs[key] = value
    }
  }
  return formInputs
}

/**
  * Get Payee type radio buttons
  *
  * @param {Immutable.list} forms List of payment forms
  * @param {function} bem
  * @return {ReactElement}
  */
const getRadioButtons = (forms, bem) => {
  const options = forms.map(form => form.get(SP_FORM_ATTRS.TYPE))

  return options.toJS().map(option => (
    {
      key: option,
      value: PAYEE_TYPES[option],
      label: <FormattedMessage {...messages[`payeeType-${option}`]} />,
      inputClassName: bem('form-input', option),
      groupClassName: bem('radio', option),
      option: Radio.RADIO_OPTIONS.BUTTON,
      modifiers: [Radio.WIDTH_MODIFIER.S],
      inline: true,
    }
  ))
}

/**
  * Get payee type radio group
  *
  * @param {Immutable.list} forms List of payment forms
  * @param {function} bem
  * @return {Object}
  */
const getRadioGroup = (forms, bem) => {
  return ([
    {
      inputName: PAYEE_TYPE_INPUT_NAME,
      label: <FormattedMessage {...messages.payeeType} />,
      type: fieldTypes.radioGroup,
      initialValue: forms.getIn([0, SP_FORM_ATTRS.TYPE]),
      radios: getRadioButtons(forms, bem),
      option: Radio.RADIO_OPTIONS.BUTTON,
      groupClassName: bem('radio-group', 'payeeType'),
      inputClassName: bem('form-input', 'payeeType'),
    },
  ])
}

/**
  * Get blueprint fields for SmartPayment
  *
  * @param {Immutable.List} forms SmartPayment forms definition
  * @param {Object} previousStepFieldsMap Previous step input names
  * @param {Immutable.list} initialValues Object with initial values for individual form fields
  * @param {string} selectedPayeeType Payee type selected in radio group
  * @param {function} bem
  * @return {Object}
  */
export const getSmartPaymentFormFields = (
  forms,
  previousStepFieldsMap,
  initialValues = List(),
  selectedPayeeType,
  bem,
) => {
  if (!Iterable.isIterable(forms) || forms.isEmpty()) {
    return {}
  }

  //saved form values (in case of switching between primary and secondary form)
  const initialValuesMap = (Iterable.isIterable(initialValues) && initialValues.size > 0)
    ? initialValues.get(selectedPayeeType, Map())
    : Map()

  const form = (forms.size > 1 && selectedPayeeType)
    //generate form according to selected payee type (if secondary form is present)
    ? forms.filter(form => form.get(SP_FORM_ATTRS.TYPE) === selectedPayeeType).get(0)
    : forms.get(0)

  //display payeeType radio group if secondary form is present
  const radioGroupFields = (forms.size > 1)
    ? getRadioGroup(forms, bem)
    : undefined

  var formItems = Iterable.isIterable(form)
    && form.size > 0
    && form.get(SP_FORM_ATTRS.ITEMS, Map())

  const isSecondaryForm = form
    && form.get(SP_FORM_ATTRS.ORDER) === FORM_ORDER.SECONDARY

  const dynamicBlueprintFields = formItems
    //remove form items (fields) from previous step (if present)
    .filter(item =>
      Object.values(previousStepFieldsMap).includes(
        item.get(SP_FORM_FIELD_ITEM.ITEM_NAME)
      ) === false
    )
    //remove fields marked as hidden
    .filter(item =>
      item.get(SP_FORM_FIELD_ITEM.ITEM_HIDDEN, false) === false
    )
    .map((item, index) => {
      const itemType = item.get(SP_FORM_FIELD_ITEM.ITEM_TYPE)
      const itemName = isSecondaryForm
        ? getSecondaryFormAuxFieldName(item.get(SP_FORM_FIELD_ITEM.ITEM_NAME))
        : item.get(SP_FORM_FIELD_ITEM.ITEM_NAME)
      const cssClassName = item.get(SP_FORM_FIELD_ITEM.CSS_CLASS_NAME, '') !== ''
        ? item.get(SP_FORM_FIELD_ITEM.CSS_CLASS_NAME)
        : `Input_${itemName}`
      const itemCssClassName = ((formItems.size - 1) === index)
        ? bem('form-input', [cssClassName, 'last-input'])
        : bem('form-input', cssClassName)
      //use stored form data initial values, if not present use values from MW
      const itemInitialValue =
        initialValuesMap.get(
          itemName,
          item.get(SP_FORM_FIELD_ITEM.ITEM_INITIAL_VALUE, '')
        )
      const itemRequired = item.get(SP_FORM_FIELD_ITEM.ITEM_REQUIRED, false)
      const itemCssGroupClassName = itemRequired && bem('required')

      const itemShowNullOption = itemType === SP_TYPE_ITEM.SELECT
        ? true
        : item.get(SP_FORM_FIELD_ITEM.ITEM_SHOW_NULL_OPTION)
      const itemNullOptionLabel = (
        itemType === SP_TYPE_ITEM.SELECT &&
        !(isDefined(item.get(SP_FORM_FIELD_ITEM.ITEM_NULL_OPTION_LABEL)))
      )
        ? <FormattedMessage {...commonMessages.selectNullOption} />
        : item.get(SP_FORM_FIELD_ITEM.ITEM_NULL_OPTION_LABEL, '')
      const itemNullOptionValue = itemType === SP_TYPE_ITEM.SELECT
        ? ''
        : item.get(SP_FORM_FIELD_ITEM.ITEM_SHOW_OPTION_VALUE, '')

      const itemData = item.get(SP_FORM_FIELD_ITEM.ITEM_DATA, List())
      const options = Iterable.isIterable(itemData) && itemData.size > 0
        ? itemData.map(dataItem => ({
          label: dataItem.get(SP_FORM_FIELD_ITEM.LABEL),
          value: dataItem.get(SP_FORM_FIELD_ITEM.VALUE),
        })).toArray()
        : []

      const itemValidators = item.get(SP_FORM_FIELD_ITEM.ITEM_VALIDATORS, List())

      const selectValidators = []
      var maxLength = 0

      itemValidators.map(validator => {
        switch (validator.get('validator')) {
          case SP_VALIDATOR_TYPE.IS_DATE:
            selectValidators.push(`isDate ${DATE_FORMAT}`)
            break
          case SP_VALIDATOR_TYPE.IS_TODAY_OR_AFTER:
            selectValidators.push(`isTodayOrAfter ${DATE_FORMAT}`)
            break
          case SP_VALIDATOR_TYPE.MAX_LENGTH: {
            const params = validator.get(SP_FORM_FIELD_ITEM.PARAMS, List())
            maxLength = params.get(0).get(SP_FORM_FIELD_ITEM.COUNT)
            selectValidators.push(`maxLength ${maxLength}`)
            break
          }
          case SP_VALIDATOR_TYPE.REGEXP: {
            const params = validator.get(SP_FORM_FIELD_ITEM.PARAMS, List())
            const regexpValue = params.get(0).get(SP_VALIDATOR_TYPE.REGEXP)

            if (isDefined(regexpValue)) {
              selectValidators.push(`validateByRegExp ${regexpValue}`)
            }
          }
        }
      })

      const itemModifiers = [
        WIDTH_MODIFIER[item.get(SP_FORM_FIELD_ITEM.ITEM_MODIFIER)] || WIDTH_MODIFIER.L,
      ]

      if (itemName === BANK_CODE && maxLength === 0) {
        selectValidators.push(`maxLength ${BANK_CODE_MAX_LENGTH}`)
      }

      return {
        inputName: itemName,
        label: item.get(SP_FORM_FIELD_ITEM.ITEM_LABEL),
        type: getItemType(itemType),
        modifiers: itemModifiers,
        inputClassName: itemCssClassName,
        groupClassName: itemCssGroupClassName,
        formOptions: {
          validationOptions: {
            required: itemRequired,
          },
          validators: selectValidators,
        },
        options,
        initialValue: `${itemInitialValue}`,
        defaultValue: `${itemInitialValue}`,
        currencyCode: item.get(SP_FORM_FIELD_ITEM.ITEM_CURRENCY_CODE, ''),
        showNullOption: itemShowNullOption,
        nullOptionLabel: `${itemNullOptionLabel}`,
        nullOptionValue: `${itemNullOptionValue}`,
      }
    })

  return radioGroupFields
    ? [
      ...radioGroupFields,
      ...dynamicBlueprintFields.toJS(),
    ]
    : [...dynamicBlueprintFields.toJS()]
}
