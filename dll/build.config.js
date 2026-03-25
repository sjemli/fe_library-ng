const path = require('path')
const config = {
  APP_NAME_SHORT: 'LB',
  APP_BUILD_PATH: __dirname,
  PLATFORM_LIBRARY_ROOT_PATH: path.resolve(__dirname, '../'),
  DLL_BUILD_PATH: path.join(__dirname, process.env.NODE_ENV),
}

module.exports = config
