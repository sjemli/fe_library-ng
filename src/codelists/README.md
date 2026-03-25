# Codelists library component
Decorator for endpoints to work as codelists - data are loaded only once.

## injectCodelists
Inject data from endpoints into a component as codelists.

### How to use it

1. import
```javascript
import injectCodelists from '@leveris/library-codelists'
```

2. decorate component
```javascript
decorate(
  ...
  injectCodelists([
    endpoints.getProductTypesGetNames, // array of endpoints
  ]),
),
  ...
```

3. define proptypes
```javascript
import { codelistsPropType } from '@leveris/library-codelists'
...
static propTypes = {
  codelists: codelistsPropType,
}
```

4. get data from codelists
```javascript
import { getCodeList } from '@leveris/library-codelists'
...
const {
  data,
  apiState: {
    requesting,
    loaded,
    error,
  },
} = getCodeList(
  this.props.codelists,
  endpoints.getProductTypesGetNames
)
```

5. reload codelists on demand
```javascript
import { reloadCodeLists } from '@leveris/library-codelists'
...
this.props.reloadCodeLists(endpoints.getProductTypesGetNames)
```

## Hooks
### useCodelist
```javascript
import { useCodelist } from '@leveris/library-codelists'

...

const {
  data,
  apiState,
} = useCodelist(endpoint)
```

you can reload codelist with **force** argument
```javascript
const {
  data,
  apiState,
} = useCodelist(endpoint, true)
```
## Legacy codelist
For old codelist which is not as separated endpoint with old structure.

```diff
- import injectCodelists from '@leveris/appstore/codelists'
+ import injectCodelists from '@leveris/library-codelists/legacy'
```

