const development = require('./development/vendor-manifest.json')
const production = require('./production/vendor-manifest.json')

if (process.env.NODE_ENV === 'development') {
  module.exports = development
} else {
  module.exports = production
}
