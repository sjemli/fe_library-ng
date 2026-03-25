import Textarea from '.'

export default [
  {
    component: Textarea,
    name: 'Textarea',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'Textarea',
      label: 'Label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        Textarea.WIDTH_MODIFIER.L,
      ],
      disabled: false,
      placeholder: 'placeholder',
    },
  },
]
