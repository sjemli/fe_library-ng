import DateRangePicker from '.'

export default [
  {
    component: DateRangePicker,
    name: 'DateRangePicker',
    intl: true,
    url: '/',
    ui: true,
    props: {
      label: 'Date Range Picker',
      modifiers: [
        DateRangePicker.WIDTH_MODIFIER.L,
      ],
      inputName: 'DateRangePicker',
      disabled: false,
    },
  },
]
