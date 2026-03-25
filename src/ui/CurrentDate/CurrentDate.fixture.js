
import CurrentDate from '.'

const docs = {
  dateFormat: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  dateFormat: '',
}

export default [
  {
    component: CurrentDate,
    name: 'CurrentDate',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
