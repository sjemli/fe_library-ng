
import WithPending from '.'

const docs = {
  pending: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  pendingElement: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  pending: false,
  pendingElement: '',
}

export default [
  {
    component: WithPending,
    name: 'WithPending',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
