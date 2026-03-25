// react
import React from 'react'
import { render } from 'react-dom'
import { Provider, ReactReduxContext } from 'react-redux'

// redux
import {
  combineReducers,
  createStore,
  compose,
  applyMiddleware,
} from 'redux'
import thunk from 'redux-thunk'
import multi from 'redux-multi'
import { createLogger } from 'redux-logger'
import { ConnectedRouter, connectRouter, routerMiddleware } from 'connected-react-router'
import { createBrowserHistory } from 'history'
import deepmerge from 'deepmerge'

import 'hacktimer/HackTimer.silent.min'
import {
  getTokenExpiration,
} from '@leveris/platform-auth'
import {
  createSession,
} from '@leveris/platform-session'
import { timeMiddleware } from '@leveris/middleware-time'
import { middleware as websocketMiddleware } from '@leveris/platform-websockets'
import {
  middleware as apiMiddleware,
} from '@leveris/platform-api'
import {
  setupShared,
} from '@leveris/platform-shared'
import {
  getLocales,
  setLanguage,
  localeLoaded,
  setLocaleMap,
} from '@leveris/platform-i18n/IntlProvider'
import {
  createModuleLoader,
  moduleLoaderMiddleware,
  MODS_MODULE_LOADER_EVENT_READY,
  MODS_MODULE_LOADER_EVENT_MODULE_LOAD,
  ModulesProvider,
} from '@leveris/platform-modules'
import {
  buildPaths,
  setPaths,
  middleware as platformRouterMiddleware,
} from '@leveris/platform-router'

import { setHtmlLang } from '@leveris/middleware-side-effect/actions'
import { sideEffectMiddleware } from '@leveris/middleware-side-effect'
import {
  middleware as storageMiddleware,
  registerStorageGlobalEventListener,
} from '@leveris/middleware-storage'

import {
  ERROR_CATEGORY,
  reportError,
  errorLoggerMiddleware,
  catchUnhandledRejections,
} from '@leveris/library-utils/errors'
import {
  prefixedRelativeUrl,
  isDefined,
  isFunction,
  isIE,
} from '@leveris/library-utils/common'
import { middleware as downloadMiddleware } from '@leveris/library-download'

import coreMiddleware from './middleware'
import platformReducers from './reducers'
import App from './App'

const DEFAULT_LANGUAGE = 'en'
const DEFAULT_LANGUAGE_LOCALE = 'en'
const DEFAULT_LANGUAGE_LOCALES = {
  [DEFAULT_LANGUAGE]: DEFAULT_LANGUAGE_LOCALE,
}

const history = createBrowserHistory()

/**
 * Renders React application
 * @param {Object} store - redux store
 * @param {Object} config - application config
 * @param {function} applicationComponent - application component
 * @param {Object} moduleLoader - moduleLoader
 *
 * @returns {void}
 */
const renderApp = (store, config, applicationComponent, moduleLoader) => {
  return render(
    <Provider store={store}>
      <ConnectedRouter history={history} context={ReactReduxContext}>
        <ModulesProvider loader={moduleLoader}>
          <App
            history={history}
            defaultLanguage={config.defaultLanguage || DEFAULT_LANGUAGE}
            languagesLocale={config.languagesLocale || DEFAULT_LANGUAGE_LOCALES}
            applicationComponent={applicationComponent}
            errorComponent={config.errorComponent}
            config={config}
          />
        </ModulesProvider>
      </ConnectedRouter>
    </Provider>,
    (document.getElementById('app') || document.body)
  )
}

/**
 * Runs application
 *
 * @param {Object} store - redux store
 * @param {Object} config - application config
 * @param {ReactElement} applicationComponent
 * @param {Object} moduleLoader - moduleLoader
 */
const run = async (store, config, applicationComponent, moduleLoader) => {
  renderApp(store, config, applicationComponent, moduleLoader)
}

/**
 * Rewrite some intl function for IE browsers
 * @param  {Array} methods Allowed languages
 */
const rewriteIntlFunctions = methods => {
  if (global.Intl && methods.length > 0) {
    const IntlPolyfill = require('intl')
    methods.forEach(method => {
      Intl[method] = IntlPolyfill[method]
    })
  }
}

/**
 * Loads default language and loads polyfill
 * @param {Object} store - redux store
 * @param {Object} config - config
 * @returns {Promise}
 */
const setupLanguageAndLocales = async (store, config = {}) => {

  const {
    intlOwerrideMethods = [],
    setupLoacales = () => Promise.resolve({
      defaultLanguage: DEFAULT_LANGUAGE,
      defaultLanguageLocale: DEFAULT_LANGUAGE_LOCALE,
    }),
  } = config

  // For IE need to be override some intl method
  // Because intl in IE parse diferent then other major browsers
  // Temporary to fix https://bit.ly/2IUt88q
  if (isIE()) {
    rewriteIntlFunctions(intlOwerrideMethods)
  }

  const locales = await setupLoacales()

  const {
    defaultLanguage,
    defaultLanguageLocale,
  } = locales

  if (!window.intl) {
    await import('intl')
  }

  const languagesLocale = locales.languagesLocale || { [defaultLanguage]: defaultLanguageLocale }

  const locale = await getLocales(defaultLanguageLocale, prefixedRelativeUrl())
  await store.dispatch(localeLoaded(locale, defaultLanguage))
  await store.dispatch(setLocaleMap(languagesLocale))
  store.dispatch(setLanguage(defaultLanguage))
  // Temporary solution to change lang in <html> tag
  store.dispatch(setHtmlLang(defaultLanguageLocale))

  return deepmerge(config, { defaultLanguage, languagesLocale })
}

/**
 * Starts application, gets user's token,
 * checks localisation and runs application
 * Returns store
 *
 * @param {Object} config - configuration options
 * @param {Object} config.routes - default language to use for application
 * @param {Object} [config.shared] - set application shared data
 * @param {string} [config.defaultLanguage=en] - default language to use for application
 * @param {ReactElement} applicationComponent
 *
 * @returns {Object}
 */
const start = async (config = {}, applicationComponent) => {

  const {
    middleware = {},
    reducers: appReducers = {},
    platformReducers: appPlatformReducers = {},
    libraryReducers = {},
    session: sessionConfig,
    onBeforeStart,
    onModuleLoad,
    modules = process.env.MODULES,
  } = config

  const moduleLoader = createModuleLoader(modules)

  /* eslint-disable no-underscore-dangle */
  const composeEnhancers = process.env.NODE_ENV === 'development'
    ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
    : compose
  /* eslint-enable no-underscore-dangle */

  const reducer = combineReducers({
    modules: moduleLoader.getReducer(),
    root: combineReducers({
      ...platformReducers,
      ...appPlatformReducers,
    }),
    router: connectRouter(history),
    library: combineReducers(libraryReducers),
    ...appReducers,
  })

  const session = createSession(sessionConfig)

  const middlewares = [
    thunk,
    multi,
    session.middleware,
    coreMiddleware(config, moduleLoader),
    routerMiddleware(history),
    platformRouterMiddleware,
    sideEffectMiddleware,
    errorLoggerMiddleware,
    moduleLoaderMiddleware(moduleLoader),
    apiMiddleware,
    storageMiddleware,
    websocketMiddleware,
    timeMiddleware,
    downloadMiddleware,
    ...middleware,
  ]

  if (process.env.LOGGER) {
    middlewares.push(createLogger({ collapsed: true }))
  }

  const store = composeEnhancers(
    applyMiddleware(
      ...middlewares,
    )
  )(createStore)(reducer)

  registerStorageGlobalEventListener(store)

  moduleLoader.setStore(store)
  session.setStore(store)

  // Small extend for GA and redux history
  history.listen(location => {
    if (isDefined(window.ga)) {
      window.ga('send', 'pageview', location.pathname)
    }
  })

  if (isFunction(onBeforeStart)) {
    onBeforeStart(store)
  }

  const tokenExpiration = getTokenExpiration()

  if (tokenExpiration) {
    session.startActivity(tokenExpiration)
  }

  moduleLoader.subscribe((event, ...args) => {
    if (event === MODS_MODULE_LOADER_EVENT_MODULE_LOAD && isFunction(onModuleLoad)) {
      onModuleLoad(store, args[0])
    } else  if (event === MODS_MODULE_LOADER_EVENT_READY) {
      setupShared(
        store,
        config.shared,
        moduleLoader,
      )
      store.dispatch(
        setPaths(
          buildPaths(
            config.paths,
            moduleLoader,
            store.getState(),
          )
        )
      )
    }
  })

  const configWithLocales = await setupLanguageAndLocales(store, config)
  run(
    store,
    configWithLocales,
    applicationComponent,
    moduleLoader,
  )
  return store
}

/**
 * Start with try catch block and reporting
 */
const safeStart = async (...args) => {
  catchUnhandledRejections()

  try {
    await start(...args)
  } catch (e) {
    reportError(
      ERROR_CATEGORY.GENERAL,
      e.toString(),
      e.stack,
    )
  }
}

export {
  safeStart as start,
}

