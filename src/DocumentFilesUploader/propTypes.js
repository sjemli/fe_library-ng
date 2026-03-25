import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'

import {
  LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES,
  LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES,
  LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES,
} from './constants'

export const documentTypesPropType =
  ImmutablePropTypes.listOf(documentTypePropType)

export const documentTypePropType = ImmutablePropTypes.mapContains({
  [LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.CODE]: PropTypes.string,
  [LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.FILE_TYPES]: fileTypesPropType,
  [LIB_DOC_UPLOAD_DOC_TYPE_PROPERTIES.ATTRIBUTES]: documentAttributesPropType,
})

export const fileTypesPropType = ImmutablePropTypes.listOf(
  ImmutablePropTypes.contains({
    [LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.ALLOWED_EXTENSIONS]:
      PropTypes.arrayOf(PropTypes.string),
    [LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.CODE]: PropTypes.string,
    [LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.LABEL]: PropTypes.node,
    [LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.SIZE_LIMIT]: PropTypes.number,
    [LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.MANDATORY]: PropTypes.bool,
    [LIB_DOC_UPLOAD_FILE_TYPE_PROPERTIES.MAX_COUNT]: PropTypes.number,
  })
)

export const documentAttributesPropType = ImmutablePropTypes.listOf(
  ImmutablePropTypes.contains({
    [LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES.CODE]: PropTypes.string,
    [LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES.DATA_TYPE]: PropTypes.string,
    [LIB_DOC_UPLOAD_DOC_ATTRIBUTE_PROPERTIES.MANDATORY]: PropTypes.bool,
  })
)
