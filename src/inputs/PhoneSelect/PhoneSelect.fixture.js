import PhoneSelect from '.'

const prefixOptions = [
  {
    label: '+420',
    value: 'cz',
  },
  {
    label: '+44',
    value: 'uk',
  },
]

export default [
  {
    component: PhoneSelect,
    name: 'PhoneSelect',
    intl: true,
    url: '/',
    ui: true,
    props: {
      prefixOptions,
      label: 'label',
      secondaryLabel: 'Secondary Label',
      disabled: false,
    },
  },
]
