import Input from '@leveris/library-input'
import Number from '@leveris/library-number'
import Money from '@leveris/library-money'
import MoneyModel from '@leveris/library-input-money-model'
import Checkbox from '@leveris/library-checkbox'
import Textarea from '@leveris/library-textarea'
import Select from '@leveris/library-select'
import Multiselect from '@leveris/library-multiselect-with-pills'
import FileUpload from '@leveris/library-file-upload'
import DatePicker, { DateNowPicker } from '@leveris/library-date-picker'
import DateTimePicker, { DateTimeNowPicker } from '@leveris/library-date-time-picker'
import Toggle from '@leveris/library-toggle'
import CheckboxGroup from '@leveris/library-checkbox-group'
import TimeInput from '@leveris/library-time-input'
import RadioGroupGenerator from './RadioGroupGenerator'
import Iban from '@leveris/library-iban'
import SelectPicker from '@leveris/library-select-picker'
import FormattedFormText from '@leveris/library-formatted-form-text'
import Range, {
  NumberRange,
  MoneyRange,
} from '@leveris/library-range'

export const fieldTypes = {
  input: 'input',
  number: 'number',
  money: 'money',
  moneymodel: 'moneymodel',
  textarea: 'textarea',
  checkbox: 'checkbox',
  select: 'select',
  multiselect: 'multiselect',
  fileUpload: 'fileUpload',
  datePicker: 'datePicker',
  dateNowPicker: 'dateNowPicker',
  dateTimePicker: 'dateTimePicker',
  dateTimeNowPicker: 'dateTimeNowPicker',
  toggle: 'toggle',
  radioGroup: 'radioGroup',
  checkboxGroup: 'checkboxGroup',
  time: 'timeInput',
  iban: 'iban',
  selectPicker: 'selectPicker',
  range: 'range',
  numberRange: 'numberRange',
  moneyRange: 'moneyRange',
  formattedFormText: 'formattedFormText',
}

export const fieldTypeMappings = {
  [fieldTypes.input]: Input,
  [fieldTypes.number]: Number,
  [fieldTypes.money]: Money,
  [fieldTypes.moneymodel]: MoneyModel,
  [fieldTypes.textarea]: Textarea,
  [fieldTypes.checkbox]: Checkbox,
  [fieldTypes.select]: Select,
  [fieldTypes.multiselect]: Multiselect,
  [fieldTypes.fileUpload]: FileUpload,
  [fieldTypes.datePicker]: DatePicker,
  [fieldTypes.dateNowPicker]: DateNowPicker,
  [fieldTypes.dateTimePicker]: DateTimePicker,
  [fieldTypes.dateTimeNowPicker]: DateTimeNowPicker,
  [fieldTypes.toggle]: Toggle,
  [fieldTypes.radioGroup]: RadioGroupGenerator,
  [fieldTypes.checkboxGroup]: CheckboxGroup,
  [fieldTypes.time]: TimeInput,
  [fieldTypes.iban]: Iban,
  [fieldTypes.selectPicker]: SelectPicker,
  [fieldTypes.range]: Range,
  [fieldTypes.numberRange]: NumberRange,
  [fieldTypes.moneyRange]: MoneyRange,
  [fieldTypes.formattedFormText]: FormattedFormText,
}
