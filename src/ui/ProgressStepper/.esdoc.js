const config = require('@leveris/esdoc-config')

config.source = '.'
config.excludes = [ "node_modules", "doc" ]
config.plugins.push({
  name: 'esdoc-importpath-plugin',
  option: {
    replaces: [
      { from: '^ProgressStepper/', to: '' }
    ]
  }
})

module.exports = config
