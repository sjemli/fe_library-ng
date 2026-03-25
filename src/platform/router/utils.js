import { Map } from 'immutable'

import {
  isFunction,
  isDefined,
  isUndefined,
  isNil,
  prefixedRelativeUrl,
} from '@leveris/library-utils/common'

/**
 * Get paths prefixed by match
 * @param {Object} routerMatch Match from props after decorate withRouter
 * @param {Object} paths Obejct of paths
 * @returns {Object}
 */
export const getPrefixedPaths = (routerMatch, paths) => {
  if (routerMatch) {
    return Object.keys(paths).reduce((reduced, pathName) => {
      const path = paths[pathName]

      if (path && isDefined(path.path)) {
        return {
          ...reduced,
          ...prefixPath(path, pathName, routerMatch),
        }
      }

      return reduced
    }, { ...paths })
  }

  return paths
}

/**
 * Get right checked paths
 * @param {function} hasRights Has right function from injectRight
 * @param {Object} paths Paths object from path.js
 * @param {ReactElement} AccessDeniedComponent Access denied component
 * @return {Object}
 */
export const getRightsCheckPaths = (hasRights, paths, AccessDeniedComponent) => {
  if (isFunction(hasRights) === false) {
    return paths
  }

  return Object.keys(paths).reduce((reduced, pathName) => {
    const path = paths[pathName]

    if (path && isDefined(path.rights)) {
      return {
        ...reduced,
        ...rightsCheckPath(path, pathName, hasRights, AccessDeniedComponent),
      }
    }

    return reduced
  }, { ...paths })
}

/**
 * Prepare paths for use
 * Prefix them and check if have rights
 * @param {Object} paths Paths object from path.js
 * @param {Object} routerMatch Match from props after decorate withRouter
 * @param {Function} hasRights Has right function from injectRight
 * @param {ReactElement} AccessDeniedComponent Access denied component
 * @return {Obejct}
 */
export const preparePaths = (paths, routerMatch, hasRights, AccessDeniedComponent) => {
  if (isFunction(hasRights) === false || isNil(routerMatch)) {
    return paths
  }

  return Object.keys(paths).reduce((reduced, pathName) => {
    const path = paths[pathName]

    if (isDefined(path)) {
      return {
        ...reduced,
        [pathName]: {
          ...(rightsCheckPath(path, pathName, hasRights, AccessDeniedComponent))[pathName],
          ...(prefixPath(path, pathName, routerMatch))[pathName],
        },
      }
    }

    return reduced
  }, { ...paths })
}

/**
 * Prefix path path
 * @param {Object} path Object represent one path
 * @param {string} pathName Name of path
 * @param {Object} routerMatch Match from props after decorate withRouter
 * @return {Object}
 */
const prefixPath = (path, pathName, routerMatch) => {
  if (path && isDefined(path.path) && isDefined(routerMatch)) {
    const isRoot = routerMatch.url === '/'

    return {
      [pathName]: {
        ...path,
        path: isRoot ? prefixedRelativeUrl(path.path) : `${routerMatch.url}${path.path}`,
      },
    }
  }

  return path
}

/**
 * Right check on path object
 * Path object need to have rights Array
 * @param {Object} path Object represent one path
 * @param {string} pathName Name of path
 * @param {function} hasRights Has right function from injectRight
 * @param {ReactElement} AccessDeniedComponent Access denied component
 * @return {Object}
 */
const rightsCheckPath = (path, pathName, hasRights, AccessDeniedComponent) => {
  if (path && isDefined(path.rights)) {

    if (isNil(AccessDeniedComponent) && process.env.NODE_ENV !== 'production') {
      /* eslint-disable-next-line max-len, no-console */
      console.warn('For right function `path rights check` need to set AccessDeniedComponent to shared.config')
    }

    if (path.rights.some(right => hasRights(...right) === false)
          && isDefined(AccessDeniedComponent)
    ) {
      return {
        [pathName]: {
          ...path,
          component: AccessDeniedComponent,
        },
      }
    }
  }

  return path
}

/**
 * Generate flatten path object
 * @example
 *  const paths = { a: { path: '/a' }, b: { path: '/b' subroutes: { c: { path: '/c' } } } }
 *  flattenPaths(paths) => { a: { path: '/a' }, b: { path: '/b' }, b.c: { path: '/b/c' } }
 * @param {Array.<Object>} paths Array of path objects
 * @param {string} [prefixPath] Path prefix for recursive calling
 * @param {string} [prefixKey] Key prefix for recursive calling
 * @return {Object}
 */
export const flattenPaths = (paths, prefixPath = '', prefixKey = '') => {
  return Object.keys(paths).reduce((reducer, key) => {
    const path = paths[key]
    const prefixedKey = prefixKey ? `${prefixKey}.${key}` : key
    const prefixedPath = `${prefixPath}${path.path}`

    reducer[prefixedKey] = {
      ...path,
      path: prefixedPath,
    }

    if (path.subroutes) {
      reducer = {
        ...reducer,
        ...flattenPaths(path.subroutes, prefixedPath, prefixedKey),
      }
    }

    return reducer
  }, {})
}

/**
 * Search for match in all children of paths
 * @param {Immutable.Map} paths
 * @param {Array.<string>} newParts
 * @returns {string?}
 */
export const findPathInChildren = (paths, newParts) => {
  return paths.reduce((reduced, path, pathKey) => {
    if (reduced) {
      return reduced
    }

    const result = resolveRoutePath(paths.getIn([pathKey, 'subroutes'], Map()), newParts)

    if (result) {
      return path.get('path') + result
    }

    return undefined
  }, undefined)
}

/**
 * Resolves path given by parts ['module_name', 'route_name', 'other_route']
 * into url path
 * @param {Immutable.Map} paths - paths object
 * @param {Array.<string>} parts - parts of route path identification
 * @returns {string}
 */
export const resolveRoutePath = (paths, parts) => {
  // if there are no paths we return undefined right away
  if (paths.size === 0) {
    return undefined
  }

  const part = parts[0]
  const path = paths.getIn([part, 'path'])
  const newParts = isDefined(path) ? parts.slice(1) : parts

  // if there are no parts left, we have successful match so we return it
  if (newParts.length === 0) {
    return path
  } else {
    if (path) {
      const result = resolveRoutePath(paths.getIn([part, 'subroutes'], Map()), newParts)
      return result ? path + result : undefined
    } else {
      // if path doesn't match, we have to check all paths and their children
      return findPathInChildren(paths, newParts)
    }
  }
}

/**
 * Replaces params (:param) in url with provided values in params
 * @param {string} path
 * @param {Object} params
 * @returns {string}
 */
export const replaceParams = (path, params) => {
  if (params) {
    // matches (:param) or :param with optional trailing /
    const re = /\(?\/?:([^/)]+)\)?\/?\)?/g
    let match
    let updatedPath = path

    while ((match = re.exec(path)) !== null) {
      const param = match[1]
      if (isUndefined(params[param])) {
        // replaces (:param) or :param with optional / around param
        const undefinedParamRe = RegExp(`(\\(|\\(\\/):${param}(\\/\\)|\\))`)
        updatedPath = updatedPath.replace(undefinedParamRe, '')
      }
      updatedPath = updatedPath
        .replace(`:${param}`, params[param])
        .replace('(', '')
        .replace(')', '')
    }

    return updatedPath
  } else {
    return path
  }
}

/**
 * Add query params
 * @param {string} path
 * @param {Object} params
 * @returns {string}
 */
export const addQueryParams = (path, params) => {
  if (params) {
    const keys = Object.keys(params)

    if (keys.length > 0) {
      const queryParams = keys.map(key => `${key}=${params[key]}`).join('&')
      return `${path}?${queryParams}`
    }
  }

  return path
}

/**
* Resolves link to path
* @param {string} path
* @param {Object} params
* @param {Immutable.Map} pathStructure
* @param {Object} queryParams
* @returns {string}
*/
export const linkTo = (path, params = {}, pathStructure, queryParams) => {
  if (!path) {
    return ''
  }

  const resolvedPath = resolveRoutePath(
    pathStructure,
    path.split('.')
  )

  if (typeof resolvedPath === 'string') {
    return prefixedRelativeUrl(
      addQueryParams(
        replaceParams(resolvedPath, params),
        queryParams,
      )
    )
  } else {
    return ''
  }
}

/**
 * Resolve link from state
 * @param {Object} state
 * @param {strng} path
 * @param {Object} params
 * @param {Object} queryParams
 * @returns {string}
 */
export const linkToFromState = (state, path, params, queryParams) => {
  const pathStructure = state.root.router.get('paths', Map())
  return linkTo(path, params, pathStructure, queryParams)
}
