import MultiselectWithPills from '.'

const options = [
  { label: 'Option 1', value: 'value1' },
  { label: 'Option 2', value: 'value2' },
]

export default [
  {
    component: MultiselectWithPills,
    name: 'MultiselectWithPills',
    intl: true,
    url: '/',
    ui: true,
    props: {
      options,
      inputName: 'Multiselect',
      label: 'Label',
      secondaryLabel: 'Secondary Label',
      modifiers: [
        MultiselectWithPills.WIDTH_MODIFIER.L,
      ],
      disabled: false,
    },
  },
]
