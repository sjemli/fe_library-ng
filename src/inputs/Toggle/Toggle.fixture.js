import Toggle from '.'
export default [
  {
    component: Toggle,
    name: 'Toggle',
    intl: true,
    url: '/',
    ui: true,
    props: {
      inputName: 'Toggle',
      label: 'Label',
      secondaryLabel: 'Secondary Label',
      disabled: false,
      formProps: {
        value: false,
      },
    },
  },
]
