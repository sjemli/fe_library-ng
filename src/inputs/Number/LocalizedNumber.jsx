import React from 'react'

import {
  injectLocale,
  localeUtilsPropTypes,
  localeDataPropTypes,
} from '@leveris/platform-i18n'

import NumberInput from './Number'

/**
 * Localized number component
 * @param {Object} props
 * @return {ReactElement}
 */
const LocalizedNumber = ({
  localeUtils,
  // eslint-disable-next-line no-unused-vars
  localeData,
  ...props
}) => {

  return (
    <NumberInput
      decimalPoint={localeUtils.getDecimalPoint()}
      {...props}
    />
  )
}

LocalizedNumber.propTypes = {
  localeData: localeDataPropTypes.isRequired,
  localeUtils: localeUtilsPropTypes.isRequired,
}

const InjectedComponent = injectLocale(LocalizedNumber)

InjectedComponent.WIDTH_MODIFIER = NumberInput.WIDTH_MODIFIER
InjectedComponent.MODIFIER = NumberInput.MODIFIER

export default InjectedComponent
