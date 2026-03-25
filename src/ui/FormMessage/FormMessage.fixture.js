
import FormMessage from '.'

const docs = {
  error: {
    type: 'any',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  formStatusProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  showForFieldErrors: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  fieldsErrorMessage: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  error: '',
  showForFieldErrors: false,
}

export default [
  {
    component: FormMessage,
    name: 'FormMessage',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
