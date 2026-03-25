
import Leaders from '.'

const docs = {
  values: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  itemsClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  labelsClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  valuesClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  dotsClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  itemsClassName: '',
  labelsClassName: '',
  valuesClassName: '',
  dotsClassName: '',
}

export default [
  {
    component: Leaders,
    name: 'Leaders',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
