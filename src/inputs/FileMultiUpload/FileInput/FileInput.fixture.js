
import FileInput from '.'

const docs = {
  option: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  accept: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  buttonLabel: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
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
  disabled: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  multiple: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  onChange: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  buttonLabel: '',
  buttonClassName: '',
  disabled: false,
  multiple: false,
}

export default [
  {
    component: FileInput,
    name: 'FileInput',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
