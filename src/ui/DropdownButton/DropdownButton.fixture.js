
import DropdownButton from '.'

const docs = {
  menuTitle: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  menuItems: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  menuClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  onMenuItemClick: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  buttonOption: {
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
  align: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  menuTitle: '',
  menuClassName: '',
  buttonOption: '',
  disabled: false,
  align: '',
}

export default [
  {
    component: DropdownButton,
    name: 'DropdownButton',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
