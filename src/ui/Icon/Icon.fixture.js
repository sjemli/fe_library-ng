
import Icon from '.'

const docs = {
  icon: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  size: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  tagName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  noHover: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  failed: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  notVerified: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  unableVerify: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  verified: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  disabled: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  modifiers: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  icon: '',
  size: '',
  tagName: '',
  noHover: false,
  failed: false,
  notVerified: false,
  unableVerify: false,
  verified: false,
  disabled: false,
}

export default [
  {
    component: Icon,
    name: 'Icon',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
