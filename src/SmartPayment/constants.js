/* eslint-disable max-len */

export const SP_FORM_ATTRS = {
  CODE: 'code',
  ITEMS: 'items',
  NAME: 'name',
  ORDER: 'order',
  PAYMENT_METHOD: 'paymentMethod',
  PRIORITY: 'priority',
  TYPE: 'type',
}

export const SP_FORM_FIELD_ITEM = {
  CSS_CLASS_NAME: 'cssClassName',
  ITEM_TYPE: 'itemType',
  ITEM_NAME: 'itemName',
  ITEM_LABEL: 'itemLabel',
  ITEM_INITIAL_VALUE: 'itemInitialValue',
  ITEM_REQUIRED: 'itemRequired',
  ITEM_CURRENCY_CODE: 'itemCurrencyCode',
  ITEM_DATA: 'itemData',
  ITEM_VALIDATORS: 'itemValidators',
  ITEM_MODIFIER: 'itemModifier',
  ITEM_SHOW_NULL_OPTION: 'itemShowNullOption',
  ITEM_NULL_OPTION_LABEL: 'itemNullOptionLabel',
  ITEM_SHOW_OPTION_VALUE: 'itemShowOptionValue',
  ITEM_HIDDEN: 'itemHidden',
  // internal
  VALUE: 'value',
  LABEL: 'label',
  PARAMS: 'params',
  COUNT: 'count',
}

export const SP_VALIDATOR_TYPE = {
  IS_DATE: 'isDate',
  IS_TODAY_OR_AFTER: 'isTodayOrAfter',
  MAX_LENGTH: 'maxLength',
  REGEXP: 'regexp',
}

export const SP_TYPE_ITEM = {
  INPUT: 'Input',
  IBAN: 'Iban',
  SELECT: 'Select',
  MONEY: 'Money',
  DATE_PICKER: 'DatePicker',
}

export const BANK_CODE = 'bankCode'
export const BANK_CODE_MAX_LENGTH = '20'

export const PAYEE_TYPE_INPUT_NAME = 'payeeType'

export const PAYEE_TYPES = {
  PERSONAL: 'PERSONAL',
  BUSINESS: 'BUSINESS',
}

export const FORM_ORDER = {
  PRIMARY: 'PRIMARY',
  SECONDARY: 'SECONDARY',
}
