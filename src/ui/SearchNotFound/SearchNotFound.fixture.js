
import SearchNotFound from '.'

const docs = {
  text: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  text: '',
}

export default [
  {
    component: SearchNotFound,
    name: 'SearchNotFound',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
