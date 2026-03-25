import Number from '@leveris/library-number'
import Money from '@leveris/library-money'
import Select from '@leveris/library-select'
import DatePicker from '@leveris/library-date-picker'
import TimeInput from '@leveris/library-time-input'

export const VALUE_KEYS = [
  'from',
  'upTo',
]

export const rangeFieldTypes = {
  number: 'number',
  money: 'money',
  select: 'select',
  datePicker: 'datePicker',
  time: 'timeInput',
}

export const rangeFieldTypeMappings = {
  [rangeFieldTypes.number]: Number,
  [rangeFieldTypes.money]: Money,
  [rangeFieldTypes.select]: Select,
  [rangeFieldTypes.datePicker]: DatePicker,
  [rangeFieldTypes.time]: TimeInput,
}
