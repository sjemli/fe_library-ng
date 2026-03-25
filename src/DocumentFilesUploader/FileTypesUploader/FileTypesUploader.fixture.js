
import FileTypesUploader from '.'

const docs = {
  title: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  description: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  documentType: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onBackButtonClick: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  isBackButtonDisabled: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  moduleApiCall: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  moduleApiCallParams: {
    type: 'shape',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  method: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  actions: {
    type: 'shape',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  request: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  success: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  error: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  params: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  payload: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  submitAction: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  title: '',
  description: '',
  isBackButtonDisabled: false,
  method: '',
}

export default [
  {
    component: FileTypesUploader,
    name: 'FileTypesUploader',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
