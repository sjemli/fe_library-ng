
import Email from '.'

const docs = {
  value: {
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
}

export default [
  {
    component: Email,
    name: 'Email',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
