
import Close from '.'

const docs = {
  onClick: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  showCloseSymbol: {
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
  showCloseSymbol: false,
}

export default [
  {
    component: Close,
    name: 'Close',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
