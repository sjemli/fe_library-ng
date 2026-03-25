import PropTypes from 'prop-types'

export const nodePropTypes = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.node,
  _children: PropTypes.array,
  url: PropTypes.string.isRequired,
  icon: PropTypes.string,
  view: PropTypes.node,
})
