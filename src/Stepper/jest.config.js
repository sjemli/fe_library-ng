/* eslint-disable */
const path = require('path')
const config = require('@leveris/jest-config/jest.config.js')

config.moduleNameMapper = Object.assign({}, config.moduleNameMapper, {
  '^@leveris/appstore(.*)': path.resolve(__dirname, 'node_modules/@leveris/appstore/src$1'),
  '^@leveris/form(.*)': path.resolve(__dirname, 'node_modules/@leveris/form/src$1'),
})

config.transformIgnorePatterns = ['<rootDir>/node_module/(?!@leveris)']
module.exports = config
