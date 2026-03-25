import Password from '.'

export default [
  {
    component: Password,
    name: 'Password',
    intl: true,
    url: '/',
    ui: true,
    props: {
      label: 'label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        Password.WIDTH_MODIFIER.L,
      ],
      disabled: false,
      placeholder: 'placeholder',
    },
  },
]
