/* eslint-disable max-len */
import { List } from 'immutable'

import { BANK_CODE_MAX_LENGTH } from './constants'

export const TEST_BLOCK_NAME = 'test-form'

export const TEST_FORM = [
  {
    cssClassName: 'Input_accountNumber',
    fieldSettings: 'MANDATORY',
    isCreditorAccountNumber: true,
    isCreditorAttribute: true,
    isEditable: false,
    itemHidden: false,
    itemLabel: 'Account number',
    itemName: 'accountNumber',
    itemRequired: true,
    itemShowNullOption: false,
    itemType: 'Input',
    itemValidators: [
      {
        params: [
          { regexp: '[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}' },
        ],
        validator: 'regexp',
      },
    ],
    order: 1,
  },
  {
    cssClassName: 'Input_creditorCountry',
    fieldSettings: 'OPTIONAL',
    isCreditorAccountNumber: false,
    isCreditorAttribute: true,
    isEditable: false,
    itemData: [
      {
        label: 'Czech Republic',
        value: 'CZ',
      },
      {
        label: 'Ireland',
        value: 'IE',
      },
    ],
    itemHidden: false,
    itemInitialValue: '',
    itemLabel: 'Creditor country',
    itemName: 'creditorCountry',
    itemRequired: false,
    itemShowNullOption: false,
    itemType: 'Select',
    itemValidators: [
      {
        validator: 'maxLength',
        params: [
          { count: 2 },
        ],
      },
      {
        validator: 'regexp',
        params: [
          { regexp: '^(CZ|IE)$' },
        ],
      },
    ],
    order: 2,
  },
  {
    cssClassName: 'Input_bankCode',
    fieldSettings: 'MANDATORY',
    isCreditorAccountNumber: false,
    isCreditorAttribute: false,
    isEditable: false,
    itemHidden: false,
    itemLabel: 'Bank code',
    itemName: 'bankCode',
    itemRequired: true,
    itemShowNullOption: false,
    itemType: 'Input',
    order: 3,
  },
]

export const EXPECTED_BLUEPRINT = List([
  {
    currencyCode: '',
    defaultValue: '',
    formOptions: {
      validationOptions: {
        required: true,
      },
      validators: [
        'validateByRegExp [A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}',
      ],
    },
    groupClassName: `${TEST_BLOCK_NAME}__required`,
    initialValue: '',
    inputClassName: `${TEST_BLOCK_NAME}__form-input ${TEST_BLOCK_NAME}__form-input_Input_accountNumber`,
    inputName: 'accountNumber',
    label: 'Account number',
    modifiers: [ 'input_l' ],
    nullOptionLabel: '',
    nullOptionValue: '',
    options: [],
    showNullOption: false,
    type: 'input',
  },
  {
    currencyCode: '',
    defaultValue: '',
    formOptions: {
      validationOptions: {
        required: false,
      },
      validators: [
        'maxLength 2',
        'validateByRegExp ^(CZ|IE)$',
      ],
    },
    groupClassName: false,
    initialValue: '',
    inputClassName: `${TEST_BLOCK_NAME}__form-input ${TEST_BLOCK_NAME}__form-input_Input_creditorCountry`,
    inputName: 'creditorCountry',
    label: 'Creditor country',
    modifiers: ['input_l'],
    nullOptionLabel: '(Select)',
    nullOptionValue: '',
    options: [
      {
        label: 'Czech Republic',
        value: 'CZ',
      },
      {
        label: 'Ireland',
        value: 'IE',
      },
    ],
    showNullOption: true,
    type: 'select',
  },
  {
    currencyCode: '',
    defaultValue: '',
    formOptions: {
      validationOptions: {
        required: true,
      },
      validators: [
        `maxLength ${BANK_CODE_MAX_LENGTH}`,
      ],
    },
    groupClassName: `${TEST_BLOCK_NAME}__required`,
    initialValue: '',
    inputClassName: `${TEST_BLOCK_NAME}__form-input_last-input ${TEST_BLOCK_NAME}__form-input_last-input_Input_bankCode`,
    inputName: 'bankCode',
    label: 'Bank code',
    modifiers: [ 'input_l' ],
    nullOptionLabel: '',
    nullOptionValue: '',
    options: [],
    showNullOption: false,
    type: 'input',
  },
])
