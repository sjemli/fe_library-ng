# Formatted account number library component
Component to format the account number according to account number type. It is possible to format one account number or list of account number (first account number is selected and formatted).

## How to use it

1. format list of account numbers
```javascript
import {
  FormattedAccountNumberList,
  accountNumberPropType,
} from '@leveris/library-formatted-account-number'
...
static propTypes = {
  listOfAccountNumber: ImmutablePropTypes.listOf(accountNumberPropType).isRequired,
}
...
<FormattedAccountNumberList
  value={listOfAccountNumber}
  className={bem('account-number')}
/>
```

2. format one account number
```javascript
import {
  FormattedAccountNumber,
  accountNumberPropType,
} from '@leveris/library-formatted-account-number'
...
static propTypes = {
  accountNumber: accountNumberPropType.isRequired,
}
...
<FormattedAccountNumber
  value={accountNumber}
  className={bem('account-number')}
/>
```

## Bank code
There is a option for display bank code
`showBankCode`
```javascript
<FormattedAccountNumberList
  value={listOfAccountNumber}
  className={bem('account-number')}
  showBankCode
/>
```
It will append bank code at the end in brackets if it is available
`BE12 1234 1234 1234 (BANK01)`
