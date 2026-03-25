import ValidationMessage from '.'

const error = {
  message: {
    id: 'form.validation.required',
    defaultMessage: 'Error message',
  },
  args: {},
}

export default [
  {
    component: ValidationMessage,
    name: 'ValidationMessage',
    intl: true,
    url: '/',
    ui: true,
    props: {
      error,
      show: true,
    },
  },
]
