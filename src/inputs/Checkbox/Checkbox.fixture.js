import Checkbox from '.'

const docs = {
  formProps: {
    type: 'Object',
    leaders: [
      {
        label: 'value',
        value: 'value of checkbox',
      },
      {
        label: 'error',
        value: 'error message',
      },
      {
        label: 'valid',
        value: 'sets if field is valid',
      },
    ],
  },
  initialValue: {
    type: 'bool',
    leaders: [
      {
        label: 'true',
        value: 'Initial value checked',
      },
      {
        label: 'false',
        value: 'Initial value unchecked',
      },
    ],
  },
}

export default [
  {
    component: Checkbox,
    name: 'Checkbox',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props: {
      label: 'checkbox',
      inputName: 'checkbox',
      noValidation: false,
      initialValue: false,
      disabled: false,
      onChange: () => {},
      formProps: {},
      inputClassName: '',
      labelClassName: '',
      groupClassName: '',
      validationClassName: '',
      validationContainerClassName: '',
    },
  },
  {
    component: Checkbox,
    name: 'Checkbox - not valid',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props: {
      label: 'checkbox',
      inputName: 'checkbox',
      noValidation: false,
      initialValue: false,
      disabled: false,
      onChange: () => {},
      formProps: {
        error: {
          args: {},
          message: {
            defaultMessage: 'Error message',
            id: ' ',
          },
        },
        valid: false,
      },
      inputClassName: '',
      labelClassName: '',
      groupClassName: '',
      validationClassName: '',
      validationContainerClassName: '',
    },
  },
]
