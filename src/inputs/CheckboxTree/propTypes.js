import PropTypes from 'prop-types'

import { NODE_PROPS } from './constants'

export const checkboxTreePropType = PropTypes.shape({
  [NODE_PROPS.ID]: PropTypes.string.isRequired,
  [NODE_PROPS.LABEL]: PropTypes.string.isRequired,
  [NODE_PROPS.DESCRIPTION]: PropTypes.string,
  [NODE_PROPS.MODIFIERS]: PropTypes.array,
  [NODE_PROPS.CUSTOM_RENDER_HEADER]: PropTypes.func,
  [NODE_PROPS.CUSTOM_RENDER_DESCRIPTION]: PropTypes.func,
  [NODE_PROPS.META]: PropTypes.object,
  [NODE_PROPS.CHILDREN]: PropTypes.array,
})
