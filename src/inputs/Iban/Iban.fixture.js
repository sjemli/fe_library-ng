import Iban from '.'

export default [
  {
    component: Iban,
    name: 'Iban',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'Iban',
      label: 'Label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        Iban.WIDTH_MODIFIER.L,
      ],
      disabled: false,
      placeholder: 'placeholder',
    },
  },
]
