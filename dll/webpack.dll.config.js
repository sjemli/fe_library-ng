const path = require('path')
const settings = require('@leveris/configuration/constants/settings')

const Config = require('webpack-config').Config

const webpackConfig = (new Config()).extend(
  path.resolve(settings.PLATFORM_CONFIGURATION_ROOT_PATH, 'webpack.dll.config.js')
).merge({
  entry: {
    vendor: [
      'decimal.js',
      'history',
      'immutable',
      'intl',
      // 'moment',
      // 'moment-timezone',
      'react',
      'react-dom',
      'react-intl',
      'react-redux',
      'react-router-dom',
      'react-imported-component',
      'reselect',
      'connected-react-router',
      'redux',
      'redux-thunk',
      'xorshift',
    ],
  },
})

module.exports = webpackConfig
