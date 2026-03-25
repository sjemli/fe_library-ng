// @TODO Codelists reducer

import {
  REDUCER_NAME as AGENDAS_REDUCER_NAME,
  reducer as agendasReducer,
} from '@leveris/platform-agendas'

import {
  reducer as platformApiReducer,
  REDUCER_NAME as PLATFORM_API_REDUCER,
} from '@leveris/platform-api'

import {
  reducer as rightsReducer,
  REDUCER_NAME as RIGHTS_REDUCER_NAME,
} from '@leveris/platform-rights'

import {
  REDUCER_NAME as ROUTER_REDUCER_NAME,
  routerReducer,
} from '@leveris/platform-router'

import {
  REDUCER_NAME as SHARED_REDUCER_NAME,
  reducer as sharedReducer,
} from '@leveris/platform-shared'

import {
  REDUCER_NAME as INTL_REDUCER_NAME,
  intlReducer,
} from '@leveris/platform-i18n/IntlProvider'

import {
  REDUCER_NAME as MODULES_REDUCER_NAME,
  reducer as modulesReducer,
} from '@leveris/platform-modules'

import {
  REDUCER_NAME as LIB_AUTHORIZATION_REDUCER,
  authorizationReducer,
} from '@leveris/library-authorization'

import {
  REDUCER_NAME as ENVIRONMENT_REDUCER_NAME,
  environmentReducer,
} from './environment'

export default {
  [RIGHTS_REDUCER_NAME]: rightsReducer,
  [PLATFORM_API_REDUCER]: platformApiReducer,
  [ROUTER_REDUCER_NAME]: routerReducer,
  [AGENDAS_REDUCER_NAME]: agendasReducer,
  [INTL_REDUCER_NAME]: intlReducer,
  [MODULES_REDUCER_NAME]: modulesReducer,
  [SHARED_REDUCER_NAME]: sharedReducer,
  [ENVIRONMENT_REDUCER_NAME]: environmentReducer,
  [LIB_AUTHORIZATION_REDUCER]: authorizationReducer,
}
