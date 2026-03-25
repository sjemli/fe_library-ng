# Leveris theme

## Usage

in application `build.config.js`
```js
const appCssSettings = require.resolve('@leveris/theme-leveris/_index.scss')
...
const config = {
  ...
  SASS_LOADER_DATA: `@import '${appCssSettings}';`,
  ...
}
```

