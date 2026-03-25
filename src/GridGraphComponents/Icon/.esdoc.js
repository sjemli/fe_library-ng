const config = require('@leveris/esdoc-config')
const path = require('path')

config.source = '.'
config.excludes = [ "node_modules" ]
config.plugins.push({
  name: 'esdoc-importpath-plugin',
  option: {
    replaces: [
      { from: `^${((__dirname).split(path.sep)).pop()}/`, to: '' }
    ]
  }
})

module.exports = config
