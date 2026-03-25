import PropTypes from 'prop-types'

export const LIB_API_CALL_STATE_PROPS = {
  REQUESTING: 'requesting',
  LOADED: 'loaded',
  ERROR: 'error',
  STATUS_CODE: 'statusCode',
}

export const apiCallStatePropType = PropTypes.shape({
  requesting: PropTypes.bool,
  loaded: PropTypes.bool,
  error: PropTypes.bool,
  statusCode: PropTypes.number,
})

export const intlShape = PropTypes.shape({
  locale: PropTypes.string,
  timeZone: PropTypes.string,
  formats: PropTypes.object,
  messages: PropTypes.object,
  textComponent: PropTypes.any,
  defaultLocale: PropTypes.string,
  defaultFormats: PropTypes.object,
  onError: PropTypes.func,
  formatDate: PropTypes.func.isRequired,
  formatTime: PropTypes.func.isRequired,
  formatNumber: PropTypes.func.isRequired,
  formatPlural: PropTypes.func.isRequired,
  formatMessage: PropTypes.func.isRequired,
  formatters: PropTypes.object,
})
