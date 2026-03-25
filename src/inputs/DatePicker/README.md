# Date picker library component

## DateNowPicker component
Component for picking date or immediate value. It is composed of RadioGroup input which contains 2 Radio inputs:
* immediate value (represented as `null` value)
* DatePicker for selecting date

### Usage
Usage is similar to DatePicker. There is only one difference - when the input is required, the validationOptions of the formOptions prop must have `allowNull` set to `true`, besides the usual `required` flag. This is necessary because immediate value is represented as `null`. If input is not required, no special prop is needed.

```
  formOptions={{
    validationOptions: {
      required: true,
      allowNull: true,
    },
  }}
```

### Example
```
import { DateNowPicker } from '@leveris/library-date-picker'
...
<DateNowPicker
  inputName={'inputName'}
  label={<FormattedMessage {...messages.targetDate} />}
  inputProps={{
    groupClassName: bem(FORM_PROPS.TARGET_DATE),
  }}
  formOptions={{
    validators: [
      validators.isDate(DATE_FORMAT),
    ],
    validationOptions: {
      required: true,
      allowNull: true,
    },
  }}
  disabled={disabled}
/>
```
