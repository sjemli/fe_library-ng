
import FooterButtons from '.'

const docs = {
  orText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  confirmButtonProps: {
    type: 'any',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  confirmText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  confirmClick: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  cancelButtonProps: {
    type: 'any',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  cancelText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  cancelClick: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  confirmDisabled: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  orTextClasses: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  submittingText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  middleContent: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  formStatusProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  hideCancelButton: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  confirmButtonProps: '',
  cancelButtonProps: '',
  confirmDisabled: false,
  orTextClasses: '',
  middleContent: '',
  hideCancelButton: false,
}

export default [
  {
    component: FooterButtons,
    name: 'FooterButtons',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
