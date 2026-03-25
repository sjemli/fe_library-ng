export const NAME = 'ldb_ib'

const userActivationService = 'USERACTIVATION'
const productApplicationService = 'PRODUCT-APPLICATION'

export const ENDPOINTS = {
  GET_ACTIVE_PROCESSES: 'getActiveProcesses',
  GET_PRODUCT_APPLICATION_LIST: 'getProductApplicationList',
  GET_ON_DEVICE_SECRET: 'getOnDeviceSecret',
}

export default {
  [ENDPOINTS.GET_ACTIVE_PROCESSES]: {
    service: userActivationService,
    endpoint: '/private/process/processes/!searchProcesses',
    method: 'post',
  },
  [ENDPOINTS.GET_PRODUCT_APPLICATION_LIST]: {
    service: productApplicationService,
    endpoint: '/private/product-application/applications/!list',
    method: 'post',
  },
  [ENDPOINTS.GET_ON_DEVICE_SECRET]: {
    service: userActivationService,
    endpoint: '/public/device/devices/!setDevice',
    method: 'post',
  },
  ASYNCCOMM: {
    path: '/api/mw-asynccomm-ib/socket',
    method: 'get',
  },
}
