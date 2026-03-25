import PropTypes from 'prop-types'

export const valuePropType = PropTypes.shape({
  currencyCode: PropTypes.string,
  amount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
})
