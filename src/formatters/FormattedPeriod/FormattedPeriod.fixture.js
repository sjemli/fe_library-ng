
import FormattedPeriod from '.'

const docs = {
  tagName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  period: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  tagName: 'span',
  period: '15',
}

export default [
  {
    component: FormattedPeriod,
    name: 'FormattedPeriod',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
  },
]
