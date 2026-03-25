import TimeInput from '.'

export default [
  {
    component: TimeInput,
    name: 'TimeInput',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'TimeInput',
      label: 'Label',
      modifiers: [
        TimeInput.WIDTH_MODIFIER.S,
      ],
      disabled: false,
    },
  },
]
