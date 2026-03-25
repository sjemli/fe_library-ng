/* eslint-disable */
const path = require('path')
const config = require('@leveris/jest-config/jest.config.js')

config.moduleNameMapper = Object.assign({}, config.moduleNameMapper, {
  '^@leveris/ldb-bo-library(.*)': path.resolve(__dirname, 'node_modules/@leveris/ldb-bo-library/src$1'),
  '^@leveris/appstore(.*)': path.resolve(__dirname, 'node_modules/@leveris/appstore/src$1'),
})

config.transformIgnorePatterns = ['<rootDir>/node_modules/(?!@leveris)']

module.exports = config
