import { defineMessages } from 'react-intl'

import { IB_MOBILE_OPERATION_SYSTEM_TYPES } from './constants'

export default defineMessages({
  title: {
    id: 'signup.mobileCredentials.title',
    description: 'Page title',
    defaultMessage: 'Set mobile credentials',
  },
  titleSetId: {
    id: 'signup.mobileCredentials.titleSetId',
    description: 'Page title with credentials set',
    defaultMessage: 'Set mobile credentials',
  },
  deviceId: {
    id: 'signup.mobileCredentials.deviceId',
    description: 'Label - device id',
    defaultMessage: 'Device ID',
  },
  deviceName: {
    id: 'signup.mobileCredentials.deviceName',
    description: 'Label - device name',
    defaultMessage: 'Device name',
  },
  deviceSecret: {
    id: 'signup.mobileCredentials.deviceSecret',
    description: 'Label - device secret',
    defaultMessage: 'On-device secret',
  },
  operationSystemType: {
    id: 'signup.mobileCredentials.operationSystemType',
    description: 'Label - operation system type',
    defaultMessage: 'Operation system type',
  },
  continue: {
    id: 'signup.mobileCredentials.next',
    description: 'Submit button text',
    defaultMessage: 'Continue',
  },
  [`osType-${IB_MOBILE_OPERATION_SYSTEM_TYPES.ANDROID}`]: {
    id: 'signup.mobileCredentials.osTypeAndroid',
    description: 'Label - Android',
    defaultMessage: 'Android',
  },
  [`osType-${IB_MOBILE_OPERATION_SYSTEM_TYPES.IOS}`]: {
    id: 'signup.mobileCredentials.osTypeIOS',
    description: 'Label - IOS',
    defaultMessage: 'iOS',
  },
})
