
import Confirm from '.'

const docs = {
  id: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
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
  footerButtonsProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  dismissButton: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  hideFooterButtons: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  dismissButtonText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  id: '',
  size: '',
  dismissButton: false,
  hideFooterButtons: false,
}

export default [
  {
    component: Confirm,
    name: 'Confirm',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
