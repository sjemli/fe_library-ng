
import IconText from '.'

const docs = {
  iconClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  icon: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  size: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  noHover: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  modifiers: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  iconClassName: '',
  size: '',
  noHover: false,
}

export default [
  {
    component: IconText,
    name: 'IconText',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
