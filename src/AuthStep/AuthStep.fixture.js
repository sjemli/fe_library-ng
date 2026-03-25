
import AuthStep from '.'

const docs = {
  details: {
    type: 'list',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  idAuthProcess: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  onSubmit: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onCancel: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  submitButtonText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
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
  cancelButtonText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  authProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  wrongValue: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  wrongValueTextSingle: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  wrongValueTextMultiple: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  wrongValuePasswordText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  wrongValueSMSCodeText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  confirmButtonProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  cancelButtonProps: {
    type: 'object',
    knob: {
      knobType: '',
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
  orText: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  idAuthProcess: '',
  wrongValue: false,
  orTextClasses: '',
  orText: '',
}

export default [
  {
    component: AuthStep,
    name: 'AuthStep',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
