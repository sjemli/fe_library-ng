import DateTimePicker from '.'

export default [
  {
    component: DateTimePicker,
    name: 'DateTimePicker',
    intl: true,
    url: '/',
    ui: true,
    props: {
      label: 'Date Time Picker',
      modifiers: [
        DateTimePicker.WIDTH_MODIFIER.L,
      ],
      inputName: 'DateTimePicker',
      disabled: false,
    },
  },
]
