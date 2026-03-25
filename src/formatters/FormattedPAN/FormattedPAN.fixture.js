
import FormattedPAN from '.'

const docs = {
  value: {
    type: 'string',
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
}

const props = {
  value: '',
  className: '',
}

export default [
  {
    component: FormattedPAN,
    name: 'FormattedPAN',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
