const path = require('path')
const config = require('@leveris/esdoc-config')

config.source = '.'
config.excludes = [ "node_modules" ].concat(config.excludes || [])
config.plugins.push({
  name: 'esdoc-importpath-plugin',
  option: {
    replaces: [
      { from: `^${((__dirname).split(path.sep)).pop()}/`, to: '' }
    ]
  }
})

module.exports = config

