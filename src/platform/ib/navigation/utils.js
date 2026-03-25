import React from 'react'

import {
  Route,
} from '@leveris/platform-router'

import AccessDenied from '@leveris/library-access-denied'
import ErrorPage from '@leveris/library-error-page'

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

/**
 * Create component path object
 * @param {Function} component ReactComponent function
 * @param {string} path route path
 * @param {Object} props Component default property
 * @return {Object}
 */
export const createComponentPath = (component, path, props) => ({
  accessDenied: AccessDenied,
  moduleError: ErrorPage,
  component,
  path,
  props,
})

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
