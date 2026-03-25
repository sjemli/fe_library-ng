
import Stepper from '.'

const docs = {
  setActiveStep: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  setFormNotSubmitting: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  submitStep: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  resetStep: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  resetStepField: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  removeForm: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  initStepper: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  dispatch: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  name: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  currentStepIndex: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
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
  onSubmit: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  steps: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  submitText: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  submittingText: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  nextStepText: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  submitProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  props: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  stepsData: {
    type: 'map',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  stepsProgressComponent: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  readOnly: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  inModal: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  name: '',
  currentStepIndex: 0,
  submitText: '',
  submittingText: '',
  nextStepText: '',
  readOnly: false,
  inModal: false,
}

export default [
  {
    component: Stepper,
    name: 'Stepper',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
