import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'
import { connect } from 'react-redux'

import { injectShared } from '@leveris/platform-shared'
import {
  isDefined,
  isUndefined,
  isFunction,
  decorate,
} from '@leveris/library-utils/common'
import { intlShape } from '@leveris/library-common/constants/propTypes'

import { getActiveLanguage } from './IntlProvider'
import { INJECT_LOCALE_CONFIG } from './constants'

export const localeUtilsPropTypes = PropTypes.shape({
  getCurrencySymbol: PropTypes.func.isRequired,
  getDecimalPoint: PropTypes.func.isRequired,
  getDateFormat: PropTypes.func.isRequired,
})

export const localeDataPropTypes = PropTypes.shape({
  language: PropTypes.string.isRequired,
  date: PropTypes.shape({
    ca: PropTypes.arrayOf(PropTypes.string).isRequired,
    calendars: PropTypes.object.isRequired,
    formats: PropTypes.object.isRequired,
    hour12: PropTypes.bool.isRequired,
    hourNo0: PropTypes.bool.isRequired,
  }).isRequired,
  locale: PropTypes.string.isRequired,
  number: PropTypes.shape({
    currencies: PropTypes.objectOf(PropTypes.string).isRequired,
    nu: PropTypes.arrayOf(PropTypes.string).isRequired,
    patterns: PropTypes.shape({
      currency: PropTypes.objectOf(PropTypes.string).isRequired,
      decimal: PropTypes.objectOf(PropTypes.string).isRequired,
      percent: PropTypes.objectOf(PropTypes.string).isRequired,
    }).isRequired,
    symbols: PropTypes.objectOf(PropTypes.objectOf(PropTypes.string)).isRequired,
  }).isRequired,
})

/**
 * Injector generator
 * @param {ReactElement} WrappedComponent
 * @return {ReactElement}
 */
export const injectLocale = WrappedComponent => {

  /**
   * Injection interface for inject loacale
   */
  class LocaleInterface extends Component {

    static propTypes = {
      intl: intlShape,
      activeLanguage: PropTypes.string,
      getConfig: PropTypes.func.isRequired,
    }

    static defaultProps = {
      intl: {},
      activeLanguage: undefined,
    }

    /**
     * @constructor
     */
    constructor() {
      super(...arguments)

      this.getCurrencySymbol = this.getCurrencySymbol.bind(this)
      this.getDecimalPoint = this.getDecimalPoint.bind(this)
      this.getIntlData = this.getIntlData.bind(this)
      this.getDateFormat = this.getDateFormat.bind(this)
    }

    state = {
      intlData: {},
    }

    /**
     * Component did mount
     * Load intl data
     */
    componentDidMount() {
      const {
        intl: {
          locale,
        },
      } = this.props

      this.getIntlData(locale)
    }

    /**
     * Component did update
     * @param {Object} prevProps
     */
    componentDidUpdate(prevProps) {
      if (this.props.intl.locale !== prevProps.intl.locale) {
        this.getIntlData(this.props.intl.locale)
      }
    }

    /**
     * Require intl json from intl and return them
     * @see https://www.w3schools.com/tags/ref_language_codes.asp
     *
     * @param  {string} locale ISO locale mark
     */
    getIntlData(locale) {
      const localeLoaders = this.props.getConfig(INJECT_LOCALE_CONFIG)
      if (isDefined(localeLoaders[locale]) && isFunction(localeLoaders[locale])) {
        localeLoaders[locale]().then(intlData => {
          this.setState({ intlData: {
            [locale]: intlData,
          } })
        })
      } else if (process.env.NODE_ENV === 'development') {
        // eslint-disable-next-line no-console, max-len
        console.error(`Locale config not found: config name: ${INJECT_LOCALE_CONFIG} locale: ${localeLoaders}`)
      }
    }

    /**
     * Return currency symbol by actual language and currency code
     *
     * @param  {string} currencyCode
     * @return {string}
     */
    getCurrencySymbol(currencyCode) {
      const {
        intl: { locale },
      } = this.props
      const {
        number: { currencies = {} },
      } = this.state.intlData[locale]

      return currencies[currencyCode] || currencyCode
    }

    /**
     * Return decimal point by actual language
     *
     * @return {string}
     */
    getDecimalPoint() {
      const {
        intl: { locale },
      } = this.props
      const {
        number: { symbols: { latn: { decimal } } },
      } = this.state.intlData[locale]

      return decimal
    }

    /**
     * Return date format for moment.js
     * @param {string} key Key from used locale json from section availableFormats
     * @return {string}
     */
    getDateFormat(key) {
      const {
        intl: { locale },
      } = this.props
      const {
        date: { formats: { availableFormats: { [key]: format } } },
      } = this.state.intlData[locale]

      let parsedFormat
      if (isDefined(format)) {
        parsedFormat = format
          .replace(/d/g, 'D')
          .replace(/y/g, 'YYYY')
      }

      return parsedFormat
    }

    /**
     * Render component
     *
     * @return {ReactElement}
     */
    render() {
      /* eslint-disable no-unused-vars */
      const {
        intl,
        activeLanguage: language,
        getConfig,
        ...props
      } = this.props
      /* eslint-enable no-unused-vars */
      if (isUndefined(this.state.intlData[intl.locale])) {
        return false
      }

      const localeData = {
        language,
        ...(this.state.intlData[intl.locale] || {}),
      }

      const localeUtils = {
        getCurrencySymbol: this.getCurrencySymbol,
        getDecimalPoint: this.getDecimalPoint,
        getDateFormat: this.getDateFormat,
      }

      return (
        <WrappedComponent
          {...props}
          intl={intl}
          localeData={localeData}
          localeUtils={localeUtils}
        />
      )
    }
  }

  return decorate(
    connect(state => ({
      activeLanguage: getActiveLanguage(state),
    })),
    injectShared('appstore'),
    injectIntl,
  )(LocaleInterface)
}
