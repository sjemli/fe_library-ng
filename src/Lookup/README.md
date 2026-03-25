# Lookup component
Component for searching while user types.
After selection sends selected value and item outside of this component (onSelect)

https://github.com/reactjs/react-autocomplete

## example
```
<Lookup
  label={<FormattedMessage {...messages.searchLabel} />}
  items={items}
  onChange={this.handleChange}
  getItemValue={this.getItemValue}
  renderItem={this.renderItem}
  onSelect={this.handleSelect}
  className={bem('lookup')}
  inputProps={{
    className: bem('input'),
  }}
  inline
/>
```
