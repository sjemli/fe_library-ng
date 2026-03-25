import Number from '.'

export default [
  {
    component: Number,
    name: 'Number',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'Number',
      symbol: '$',
      label: 'label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        Number.WIDTH_MODIFIER.L,
      ],
      disabled: false,
      placeholder: 'placeholder',
    },
  },
]
