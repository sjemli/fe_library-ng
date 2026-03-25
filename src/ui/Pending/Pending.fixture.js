
import Pending from '.'

const docs = {
  className: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  className: '',
}

export default [
  {
    component: Pending,
    name: 'Pending',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
