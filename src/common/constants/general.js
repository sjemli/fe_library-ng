import moment from 'moment'

// - - - - - - - - - - validation - - - - - - - - - -  //

export const LONG_STRING_MIN = '3'
export const LONG_STRING_MAX = '100'
export const SHORT_STRING_MAX = '10'
export const MIN_BIRTH_DATE = '1900-01-01'
export const EMAIL_MIN_LENGTH = 3
export const EMAIL_MAX_LENGTH = 254
export const MEBIBYTE = 1048576
export const SERVER_INTEGER_MIN = -2147483648
export const SERVER_INTEGER_MAX = 2147483647

// - - - - - - - - - - date - - - - - - - - - -  //

export const DATE_FORMAT = 'YYYY-MM-DD'
export const DATE_FORMAT_SHORT_MONTH = 'YYYY-M-DD'
export const DATE_FORMAT_SHORT_DAY = 'YYYY-MM-D'
export const DATE_FORMAT_SHORT_MONTH_DAY = 'YYYY-M-D'
export const DATE_FORMAT_MIDNIGHT = 'YYYY-MM-DDT00:00:00Z'
export const DATE_FORMAT_MIDNIGHT_LOCAL = 'YYYY-MM-DDT00:00:00'
export const SERVER_DATE_TIME_FORMAT = 'YYYY-MM-DDTHH:mm:ss.SSSSSZ'
export const SERVER_DATE_FORMAT = [ moment.ISO_8601, SERVER_DATE_TIME_FORMAT ]
export const SERVER_DATE_TIME_PARSE_FORMATS = [SERVER_DATE_TIME_FORMAT, 'YYYY-MM-DDTHH:mm:ssZ']
export const DATE_COMPONENT_FORMAT = 'DD-MM-YYYY'
export const DATE_FORMAT_DD_MMM_YYYY = 'DD MMM YYYY'
export const TIME_FORMAT_hh_mm_A = 'hh:mm A'

export const DATE_FORMATS_KEY = 'dateFormats'
export const DATE_FORMAT_SHORT_KEY = 'shortDate'
export const DATE_FORMAT_LONG_KEY = 'longDate'

export const ADULT_AGE = 18
export const LIFE_EXPECTANCY = 150

// - - - - - - - - - - reactions - - - - - - - - - -  //

export const HUMAN_REACTION_TIMEUOT = 500 // ms

export const EMPTY_VALUE = '\u2014'
export const NBSP = '\u00A0'

export const KEY_CODES = {
  ENTER: 'Enter',
  ARROW_RIGHT: 'ArrowRight',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_DOWN: 'ArrowDown',
  ARROW_UP: 'ArrowUp',
}
