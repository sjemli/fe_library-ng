import React from 'react'
import TimePickerPanel from 'rc-time-picker/lib/Panel'

import { SERVER_DATE_TIME_FORMAT } from '@leveris/library-common/constants/general'
import { WIDTH_MODIFIER, MODIFIER } from '@leveris/library-common/constants/input'
import { fieldTypes } from '@leveris/library-form/constants'

export const LIB_DOCUMENT_INIT = 'LIB_DOCUMENT_INIT'
export const LIB_DOCUMENT_RESET = 'LIB_DOCUMENT_RESET'
export const LIB_DOCUMENT_SET_SELECTED_FILE = 'LIB_DOCUMENT_SET_SELECTED_FILE'
export const LIB_DOCUMENT_GET_REQUEST = 'LIB_DOCUMENT_GET_REQUEST'
export const LIB_DOCUMENT_GET_SUCCESS = 'LIB_DOCUMENT_GET_SUCCESS'
export const LIB_DOCUMENT_GET_ERROR = 'LIB_DOCUMENT_GET_ERROR'
export const LIB_DOCUMENT_SET_REQUEST = 'LIB_DOCUMENT_SET_REQUEST'
export const LIB_DOCUMENT_SET_SUCCESS = 'LIB_DOCUMENT_SET_SUCCESS'
export const LIB_DOCUMENT_SET_ERROR = 'LIB_DOCUMENT_SET_ERROR'
export const LIB_DOCUMENT_DOWNLOAD_FILE_REQUEST = 'LIB_DOCUMENT_DOWNLOAD_FILE_REQUEST'
export const LIB_DOCUMENT_DOWNLOAD_FILE_SUCCESS = 'LIB_DOCUMENT_DOWNLOAD_FILE_SUCCESS'
export const LIB_DOCUMENT_DOWNLOAD_FILE_ERROR = 'LIB_DOCUMENT_DOWNLOAD_FILE_ERROR'
export const LIB_DOCUMENT_INITIAL_SET = 'LIB_DOCUMENT_INITIAL_SET'

export const REDUCER_NAME = 'lib-document'
export const DOCUMENT_NAMES_PREFIX = 'document'
export const DOCUMENT_TYPE_FIELD = 'documentType'
export const DOCUMENT_API_STATE_PREFIX = 'document'
export const FILE_API_STATE_PREFIX = 'file'

export const DOCUMENT_ATTRIBUTE_TYPES = {
  STRING: 'STRING',
  INTEGER: 'INTEGER',
  NUMBER: 'NUMBER',
  BOOLEAN: 'BOOLEAN',
  DATETIME: 'DATETIME',
  DATE: 'DATE',
  TIME: 'TIME',
  SELECT: 'SELECT',
  TEXT: 'TEXT',
}

export const DOCUMENT_FILE_TYPES = {
  UNKNOWN: 'UNKNOWN',
  IMAGE: 'IMAGE',
  TEXT: 'TEXT',
  PDF: 'PDF',
}

export const FIELD_TYPE_MAP = {
  [DOCUMENT_ATTRIBUTE_TYPES.STRING]: {
    fieldType: fieldTypes.input,
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.L,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.INTEGER]: {
    fieldType: fieldTypes.number,
    validators: [ 'isInteger' ],
    integerOnly: true,
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.L,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.NUMBER]: {
    type: fieldTypes.input,
    validators: [ 'isNumber' ],
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.L,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.BOOLEAN]: {
    fieldType: fieldTypes.select,
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.S,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.DATETIME]: {
    fieldType: fieldTypes.dateTimePicker,
    validators: [`isDate ${SERVER_DATE_TIME_FORMAT}`],
    calendarProps: {
      timePicker: <TimePickerPanel />,
    },
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.L,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.DATE]: {
    fieldType: fieldTypes.datePicker,
    validators: ['isDate'],
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.M,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.TIME]: {
    fieldType: fieldTypes.time,
    validators: ['isTime'],
    withSeconds: true,
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.M,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.SELECT]: {
    fieldType: fieldTypes.select,
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.M,
    ],
  },
  [DOCUMENT_ATTRIBUTE_TYPES.TEXT]: {
    fieldType: fieldTypes.textarea,
    modifiers: [
      MODIFIER.NO_MARGIN,
      WIDTH_MODIFIER.L,
    ],
  },
}

export const mimeTypesMap = {
  ['application/xml']: DOCUMENT_FILE_TYPES.TEXT,
  ['application/json']: DOCUMENT_FILE_TYPES.TEXT,
  ['application/xhtml+xml']: DOCUMENT_FILE_TYPES.TEXT,
  ['text/csv']: DOCUMENT_FILE_TYPES.TEXT,
  ['text/html']: DOCUMENT_FILE_TYPES.TEXT,
  ['text/xml']: DOCUMENT_FILE_TYPES.TEXT,
  ['text/plain']: DOCUMENT_FILE_TYPES.TEXT,
  ['application/pdf']: DOCUMENT_FILE_TYPES.PDF,
  ['image/jpg']: DOCUMENT_FILE_TYPES.IMAGE,
  ['image/jpeg']: DOCUMENT_FILE_TYPES.IMAGE,
  ['image/pjpeg']: DOCUMENT_FILE_TYPES.IMAGE,
  ['image/png']: DOCUMENT_FILE_TYPES.IMAGE,
  ['image/tiff']: DOCUMENT_FILE_TYPES.IMAGE,
  ['image/gif']: DOCUMENT_FILE_TYPES.IMAGE,
}
