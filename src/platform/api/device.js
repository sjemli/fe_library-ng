import { generateKey } from '@leveris/library-utils/math'
import {
  get as storageGet,
  set as storageSet,
} from '@leveris/library-utils/storage'

const DEVICE_ID_STORAGE_KEY = 'DEVICE_ID'

/**
 * Generate device id and store it or get already generated one
 * @return {string}
 */
export const getDeviceId = () => {
  // get device id from storage
  let deviceId = storageGet(DEVICE_ID_STORAGE_KEY, deviceId)
  if (deviceId) {
    return deviceId
  }

  // generate it if there is no id
  deviceId = generateKey()
  deviceId = `${process.env.PUBLIC_PATH.replace(/\//g, '')}-${deviceId}`
  // save it to storage
  storageSet(DEVICE_ID_STORAGE_KEY, deviceId)

  return deviceId
}
