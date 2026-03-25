# Library status component

Show status by given configuration.
It can be used in table or widget - flag usage (dafault: STATUS_USAGE.TABLE)

## example config (this one is used in RecordStatus)

```javascript
const config = {
  EXPIRED: {
    message: messages[`status-${STATUS.EXPIRED}`],
    modifier: Status.MODIFIERS.EXPIRED,
  },
  CLOSED: {
    message: messages[`status-${STATUS.EXPIRED}`],
    modifier: Status.MODIFIERS.EXPIRED,
  },
  DEFAULT: {
    message: messages[`status-${STATUS.DEFAULT}`],
    modifier: Status.MODIFIERS.DEFAULT,
  },
}
```

## usage
### table
```html
const status = item.get('status')
<Status
  config={config}
  status={status}
/>
```
### widget
```html
const status = item.get('status')
<Status
  config={config}
  status={status}
  usage={Status.STATUS_USAGE.WIDGET}
/>
```
