import PropTypes from 'prop-types'

export const dataItemPropType = PropTypes.shape({
  position: PropTypes.shape({
    x: PropTypes.number,
    y: PropTypes.number,
  }),
  component: PropTypes.elementType,
  props: PropTypes.object,
})

