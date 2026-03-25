
import CountdownWrapper from '.'

const docs = {
  countdownMessage: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  interval: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  periodic: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  interval: 0,
  periodic: false,
}

export default [
  {
    component: CountdownWrapper,
    name: 'CountdownWrapper',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
