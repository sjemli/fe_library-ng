import commonMessages from '@leveris/library-common/messages/common'
import { isDefined, isFunction } from '@leveris/library-utils/common'

import {
  FIELD_TYPE_MAP,
  DOCUMENT_ATTRIBUTE_TYPES,
} from './constants'

const yesNoOptions = [
  {
    value: `${true}`,
    labelMessage: commonMessages.yes,
  },
  {
    value: `${false}`,
    labelMessage: commonMessages.no,
  },
]

/**
 * Create fields for generated form from document attributes
 *
 * @param {Array} attributes
 * @param {boolean} readonly
 * @param {string} inputNamePrefix
 * @param {Function} bem
 * @returns {Array}
 */
export const generateFieldsFromAttributes = (
  attributes,
  readonly = false,
  inputNamePrefix = '',
  bem,
) => {
  return attributes.map(attr => {
    const {
      options,
      validators: attributeValidators,
    } = attr

    const attributeType = attr.type || attr.dataType

    const {
      fieldType,
      validators: fieldValidators,
      options: fieldOptions,
      ...restProps
    } = (FIELD_TYPE_MAP[attributeType] || {})

    const attributeOptions = attributeType === DOCUMENT_ATTRIBUTE_TYPES.BOOLEAN
      ? yesNoOptions
      : options

    const readOnly = readonly || (isDefined(attr.editable) && !attr.editable)
    const required =
      attributeType !== DOCUMENT_ATTRIBUTE_TYPES.BOOLEAN && (attr.required || attr.mandatory)

    return {
      inputName: `${inputNamePrefix}${attr.code}`,
      groupClassName: isFunction(bem)
        ? bem('attribute', attr.code)
        : undefined,
      label: attr.label,
      type: fieldType,
      disabled: readOnly,
      formOptions: {
        validationOptions: {
          required,
        },
        validators: [
          ...(attributeValidators || []),
          ...(fieldValidators || []),
        ],
      },
      options: [
        ...(attributeOptions || []),
        ...(fieldOptions || []),
      ],
      ...restProps,
    }
  })
}
