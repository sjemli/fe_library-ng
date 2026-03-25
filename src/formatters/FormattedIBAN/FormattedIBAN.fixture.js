
import FormattedIBAN from '.'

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
    component: FormattedIBAN,
    name: 'FormattedIBAN',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
