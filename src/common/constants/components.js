
// - - - - - - - - - - common - - - - - - - - - -  //

/** @see {@url http://getbootstrap.com/css/#helper-classes-colors} */
export const CONTEXTUAL_COLORS = {
  SUCCESS: 'success',
  INFO: 'info',
  WARNING: 'warning',
  DANGER: 'danger',
  DEFAULT: 'default',
  LINK: 'link',
  PRIMARY: 'primary',
}

export const MESSAGE_TYPE = {
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
}

// - - - - - - - - - - money - - - - - - - - - - //

export const MONEY_DEFAULT_SYMBOL = process.env.MONEY_DEFAULT_SYMBOL || 'GBP'
export const MONEY_DEFAULT_FRACTION = 2
export const MONEY_DEFAULT_DECIMAL_POINT = '.'

export const MONEY_SYMBOL_POSITION = {
  PRE: 'PRE',
  POST: 'POST',
}

export const MONEY_CURRENCY_SYMBOL_POSITION = {
  USD: MONEY_SYMBOL_POSITION.PRE,
  EUR: MONEY_SYMBOL_POSITION.PRE,
  GBP: MONEY_SYMBOL_POSITION.PRE,
  CZK: MONEY_SYMBOL_POSITION.POST,
}

export const CURRENCY_SYMPOLS = {
  'USD': '$', // US Dollar
  'EUR': '€', // Euro
  'CRC': '₡', // Costa Rican Colón
  'GBP': '£', // British Pound Sterling
  'ILS': '₪', // Israeli New Sheqel
  'INR': '₹', // Indian Rupee
  'JPY': '¥', // Japanese Yen
  'KRW': '₩', // South Korean Won
  'NGN': '₦', // Nigerian Naira
  'PHP': '₱', // Philippine Peso
  'PLN': 'zł', // Polish Zloty
  'PYG': '₲', // Paraguayan Guarani
  'THB': '฿', // Thai Baht
  'UAH': '₴', // Ukrainian Hryvnia
  'VND': '₫', // Vietnamese Dong
  'CZK': 'Kč', // Czech crown
}

export const FORMATTED_DATE_DEFAULT_TIME_FORMAT = 'LTS'
export const FORMATTED_DATE_DEFAULT_DATE_FORMAT = 'l'
