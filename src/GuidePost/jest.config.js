/* eslint-disable */
const path = require('path')
const config = require('@leveris/jest-config/jest.config.js')

config.transformIgnorePatterns = ['<rootDir>/node_module/(?!@leveris)']
module.exports = config
