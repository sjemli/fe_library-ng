
import MultiselectWithPills from '.'

const docs = {
  showTextTreshold: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  showTextTreshold: 0,
}

export default [
  {
    component: MultiselectWithPills,
    name: 'MultiselectWithPills',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
