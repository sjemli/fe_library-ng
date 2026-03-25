import CheckboxGroup from '.'

const docs = {
  options: {
    type: 'Array of Objects',
    leaders: [
      {
        label: 'id',
        value: 'Set inputName of Checkbox in group',
      },
      {
        label: 'label',
        value: 'Set label of Checkbox in group',
      },
    ],
  },
  formProps: {
    type: 'Object',
    leaders: [
      {
        label: 'onChange',
        value: 'function - action on change of Checkbox',
      },
      {
        label: 'value',
        value: 'Array - Array of values of Checkboxes in group',
      },
    ],
  },
  initialValue: {
    type: 'Array',
    leaders: [
      {
        label: 'Array',
        value: 'Initial values of Checkboxes',
      },
    ],
  },
}

const options = [
  {
    id: 'id1',
    label: 'label 1',
  },
  {
    id: 'id2',
    label: 'label 2',
  },
  {
    id: 'id3',
    label: 'label 3',
  },
]

export default [
  {
    component: CheckboxGroup,
    name: 'CheckboxGroup',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props: {
      options,
      label: 'Checkbox Group',
      secondaryLabel: 'Secondary label',
      formProps: {
        onChange: () => {},
      },
      noValidation: false,
      initialValue: [],
      inputClassName: '',
      labelClassName: '',
      secondaryLabelClassName: '',
      groupClassName: '',
      validationClassName: '',
      modifiers: '',
    },
  },
]
