import DateTimeRangePicker from '.'

export default [
  {
    component: DateTimeRangePicker,
    name: 'DateTimeRangePicker',
    intl: true,
    url: '/',
    ui: true,
    props: {
      label: 'Date Time Range Picker',
      modifiers: [
        DateTimeRangePicker.WIDTH_MODIFIER.L,
      ],
      inputName: 'DateTimeRangePicker',
      disabled: false,
    },
  },
]
