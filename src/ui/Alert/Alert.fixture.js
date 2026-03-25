
import Alert from '.'

const docs = {
  type: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onDismiss: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  dismissAfter: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  deferDismiss: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  text: {
    type: 'any',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  idNotification: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  showClose: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  buttonClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  text: '',
  idNotification: '',
  showClose: false,
  buttonClassName: '',
}

export default [
  {
    component: Alert,
    name: 'Alert',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
