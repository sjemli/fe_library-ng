import { AS_AUTH_JWT, callApi } from '@leveris/appstore/middleware/api'

import { NAME as ENDPOINTS_NAME } from './endpoints'

export default (action = {}, payload = {}) => callApi({
  endpointsName: ENDPOINTS_NAME,
  auth: AS_AUTH_JWT,
  ...action,
}, payload)
