import { Money } from '.'

export default [
  {
    component: Money,
    name: 'Money',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'Money',
      symbol: '$',
      label: 'Label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        Money.WIDTH_MODIFIER.L,
      ],
      disabled: false,
      placeholder: 'placeholder',
    },
  },
]
