# Rights decorators

## injectRights
Inject rights into a component
TODO

## injectEntityRights
Inject rights into a component for specific entity id

### How to use it

1. import
```javascript
import {
  injectEntityRights,
} from '@leveris/platform-rights'
```

2. decorate component


```javascript
decorate(
  ...
injectEntityRights(
  endpoints.getDepositProductsRights, // endpoint which provide rights
  { // options
    idPropName: 'idProduct',
    paramName: 'idProduct',
    propName: 'hasEntityRights',

  }
),
  ...
```

### Options
Option object is second argument of decorator

#### paramName
param for endpoint
`/some/api/call/with/{id}/!rights`
in this case you have to provide `paramName: 'id'`

#### idPropName (optional)
this specify prop name which contains id in props (_default is **id**_)
it can be string `idPropName: 'id'` or array `idPropName: ['detail', 'id'],`
prop can be mutable or immutable structure

#### propName  (optional)
You can specify prop name in which prop you will get function for right check (_default is **hasEntityRights**_)
