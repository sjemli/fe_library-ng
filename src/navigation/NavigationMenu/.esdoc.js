const config = require('@leveris/esdoc-config')

config.source = '.'
config.excludes = [ "node_modules" ]
config.plugins.push({
  name: 'esdoc-importpath-plugin',
  option: {
    replaces: [
      { from: '^NavigationMenu/', to: '' }
    ]
  }
})

module.exports = config
