
import FormattedMessage from '.'

const docs = {
  tagName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  id: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  description: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  defaultMessage: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  values: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  intl: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  tagName: '',
  id: '',
  description: '',
  defaultMessage: '',
}

export default [
  {
    component: FormattedMessage,
    name: 'FormattedMessage',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
