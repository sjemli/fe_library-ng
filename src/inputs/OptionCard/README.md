# Option card

Input-like component. It is designed for usage inside form.
It can show card component with checkbox and title with description.
If user check checkbox with can show additional form.

It send data from inside form as own value.

## Data format
```js
{
  enabled: true
  data: {} // data of inside form
}
```

For better work with data format there are constants for parameters
`OptionCard.OPTION_CARD_PROPS.ENABLED`
`OptionCard.OPTION_CARD_PROPS.DATA`

```jsx
<OptionCard
  inputName={'cardWithCheckbox'}
  title={'Label of the card'}
  description={'Longer text under title'}
  contentComponent={ComponentWithForm}
/>
```

## Initial values

```jsx
<OptionCard
  inputName={'cardWithCheckbox'}
  title={'Label of the card'}
  description={'Longer text under title'}
  initialValue={{
    [OptionCard.OPTION_CARD_PROPS.ENABLED]: true,
    [OptionCard.OPTION_CARD_PROPS.DATA]: {some: 'thing'}
  }}
  contentComponent={stepComponent}
  contentComponentProps={}
/>
```

## For inside form validation you have to use external validations

```jsx
  formOptions={{
    validators: fieldValidators,
    validateOn: [
      VALIDATE_ON.SUBMIT,
    ],
  }}
```

## Inside component
_(ComponentWithForm in example)_

Component will recieve additional props from OptionCard
* onChange
* formProps
  * contains formProps from parrent form where `onChange` handler is changed for card purposes
* data
and everything from contentComponentProps props on OptionCard

Component must call function **onChange** (pass as props) to propagate data to OptionCard component as value

```
handleChange = () => props.onChange({ new: 'data' })
```
## Full example

```jsx
<OptionCard
  inputName={'cardWithCheckbox'}
  title={'Label of the card'}
  description={'Longer text under title'}
  initialValue={{
    [OptionCard.OPTION_CARD_PROPS.ENABLED]: true,
    [OptionCard.OPTION_CARD_PROPS.DATA]: { some: 'thing' }
  }}
  contentComponent={ComponentWithForm}
  contentComponentProps={{ additional: 'props' }}
  formOptions={{
    validators: fieldValidators,
    validateOn: [
      VALIDATE_ON.SUBMIT,
    ],
  }}
/>
```
