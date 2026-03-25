# Formatted interval component

Format interval *from - to*

Output:

```text
FromFormatter - ToFormatter
```

## Usage

### Default import (FormattedInterval)

Insert props *from* and *to* with is rendable props

```javascript
<FormattedInterval
  from={(
    <Percentage
      amount={1.2}
    />
  )}
  to={(
    <Percentage
      amount={3.2}
    />
  )}
  className="optional-class-name" // Optional
  tagName="span" //Optional - default span
/>
```

Output:

```text
1.2% - 3.2%
```

### FormattedIntervalModel

Fromat intarval by data model *{ from: any, to: any }*

```javascript
<FormattedIntervalModel
  data={{
    from: 3.2
    to: '1999-01-01'
  }} // Can be immutable map too
  from={{
    component: Percentage,
    valuePropName: 'amount', // Optional - default value
  }} // Can have more props by formatter
  to={{
    component: FormattedDate
  }} // Can have more props by formatter
  className="optional-class-name" // Optional
  tagName="span" //Optional - default span
/>
```

Output:

```text
1.2% - 1.1.1999
```
