import Route from './Route'
import Link from './Link'
import injectRoutes from './injectRoutes'
import injectRouter from './injectRouter'
import routerReducer, { REDUCER_NAME } from './reducer'
import buildPaths from './buildPaths'
import MatchPropType from './matchPropType'
import middleware from './middleware'
import {
  getPrefixedPaths,
  getRightsCheckPaths,
  preparePaths,
  flattenPaths,
  linkToFromState,
} from './utils'
import { AS_CONFIG_ACCESS_DENIED } from './constants'

export * from './actions'
import {
  useLinkTo,
} from './hooks'
export {
  AS_CONFIG_ACCESS_DENIED,
  Route,
  Link,
  injectRoutes,
  injectRouter,
  routerReducer,
  REDUCER_NAME,
  buildPaths,
  MatchPropType,
  getPrefixedPaths,
  getRightsCheckPaths,
  preparePaths,
  flattenPaths,
  middleware,
  linkToFromState,
  useLinkTo,
}
