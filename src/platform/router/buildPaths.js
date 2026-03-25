import { getModuleShared } from '@leveris/platform-shared'

/**
 * Gets subroutes for path
 * @param {Object} path
 * @param {Object} moduleLoader - module loader instance
 * @param {Immutable.Map} state - Reducer state
 * @returns {Object}
 */
const getSubroutes = (path, moduleLoader, state) => {
  if (path.subroutes) {
    return addSubroutesToPaths(path.subroutes, moduleLoader, state)
  } else {
    const module = path.module && moduleLoader.getLoadedModule(path.module)
    const modulePaths = module && module.paths

    const sharedPathsNamespace = path.sharedPathsNamespace || path.module
    const sharedPaths = sharedPathsNamespace
      && getModuleShared(state, sharedPathsNamespace, 'paths')

    if (modulePaths || sharedPaths) {
      return {
        ...addSubroutesToPaths(modulePaths, moduleLoader, state),
        ...addSubroutesToPaths(sharedPaths, moduleLoader, state),
      }
    }
  }

  return {}
}

/**
 * Adds module paths as a chidlren to paths structure
 * @param {Object} paths
 * @param {Object} moduleLoader - module loader instance
 * @param {Immutable.Map} state - Reducer state
 * @returns {Object}
 */
const addSubroutesToPaths = (paths = {}, moduleLoader, state) => {
  return Object.keys(paths).reduce((reduced, pathName) => {
    const path = paths[pathName]

    if (path.subroutes || path.module || path.sharedPathsNamespace) {
      return {
        ...reduced,
        [pathName]: {
          ...path,
          subroutes: getSubroutes(path, moduleLoader, state),
        },
      }
    }

    return reduced
  }, { ...paths })
}

export default addSubroutesToPaths

/*

 === Example of paths structure ===

-- app paths ------

  loan: {
    path: '/loan',
    module: 'loan_manager'
  },
  dashboard: {
    path: '/',
  },
  administration: {
    path: '/administration',
    module: 'administration'
  }

-- loan_manager paths ------

  search: {
    path: '/'
  },
  detail: {
    path: '/:loanId'
  }

-- administration paths ------

  users_and_roles: {
    path: '/users_and_roles',
    module: 'users_and_roles'
  },
  notification: {
    path: '/notification',
    module: 'notification'
  }

-- users_and_roles ---------

  users: {
    path: '/users',
  },
  roles: {
    path: '/roles'
  }

 === Created structure of these modules ===

  loan: {
    path: '/loan',
    subroutes: {
      search: {
        path: '/'
      },
      detail: {
        path: '/:loanId'
      }
    },
  },
  dashboard: {
    path: '/',
  },
  administration: {
    path: '/administration',
    subroutes: {
      users_and_roles: {
        path: '/users_and_roles',
        subroutes: {
          users: {
            path: '/users',
          },
          roles: {
            path: '/roles',
          }
        }
      },
      notification: {
        path: '/notification'
        subroutes: {
          ...
        }
      }
    }
  }

*/
