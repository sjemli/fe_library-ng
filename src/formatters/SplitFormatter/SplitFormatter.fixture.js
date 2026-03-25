
import SplitFormatter from '.'

const docs = {
  value: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  size: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  className: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  chunkClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  value: '',
  size: 0,
  className: '',
  chunkClassName: '',
}

export default [
  {
    component: SplitFormatter,
    name: 'SplitFormatter',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
