import 'normalize.css/normalize.css'
import './common/styles/main.scss'

import '@leveris/library-common/styles/icons'
import '@leveris/library-common/styles/fonts/roboto'

import { start } from '@leveris/appstore/start'

import MainView from './MainView'

import defaultConfig from './defaultConfig'

export default (config = {}) => {
  start({
    ...defaultConfig,
    shared: {
      ...defaultConfig.shared,
    },
    ...config,
    libraryReducers: {
      ...(config.libraryReducers || {}),
      ...defaultConfig.libraryReducers,
    },
  }, MainView)
}
