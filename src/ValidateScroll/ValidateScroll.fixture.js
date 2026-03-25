
import ValidateScroll from '.'

const docs = {
  children: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  formStatusProps: {
    type: 'shape',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  valid: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  submitting: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  valid: false,
  submitting: false,
}

export default [
  {
    component: ValidateScroll,
    name: 'ValidateScroll',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
