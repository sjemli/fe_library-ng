import React from 'react'

import {
  Route,
} from '@leveris/platform-router'
import AccessDenied from '@leveris/library-access-denied'
import ErrorPage from '@leveris/library-error-page'

/**
 * Create route from paths if such path is deefined
 * @param {Object} paths
 * @param {string} pathName
 * @param {function} [component]
 * @param {Object} [props={}]
 * @returns {ReactElement}
 */
export const createRoute = (paths, pathName, component, props = {}) => {
  if (paths[pathName]) {
    return (
      <Route
        component={component}
        props={props}
        {...paths[pathName]}
      />
    )
  }

  return false
}

/**
 * Create module path definition
 * @param {string} module
 * @param {string} path
 * @param {string} [view]
 * @param {Object} options
 * @returns {Object}
 */
export const createModulePath = (module, path, view, options) => ({
  accessDenied: AccessDenied,
  moduleError: ErrorPage,
  module,
  path,
  view,
  options,
})
