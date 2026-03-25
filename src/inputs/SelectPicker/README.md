# Select picker component
SelectPicker is a combination of input and popup window. Clicking
on input opens popup window with selection mechanism inside it.
Selection is presented in a form of table with radio buttons. The user
may expand a list item to see detailed info.

## example
```
import SelectPicker from '@leveris/library-select-picker'
...
<SelectPicker
  label={<FormattedMessage {...messages.label} />}
  header={<FormattedMessage {...messages.header} />}
  subheader={<FormattedMessage {...messages.subheader} />}
  inputName={'test'}
  inputClassName={'inputClassName'}
  labelClassName={'labelClassName'}
  groupClassName={'groupClassName'}
  showNullOption
  options={[
    {
      label: 'label1',
      value: 'value1',
      data: data,
    },
    {
      label: 'label2',
      value: 'value2',
      noExpandedRow, // do now show expanded row for this option
    }
  ]}
  formOptions={
    validationOptions: {
      required: true,
    },
  }
  renderExpandedRow={this.renderExpandedRow} // redner function for detail
/>
```
