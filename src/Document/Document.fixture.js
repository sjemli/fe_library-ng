
import Document from '.'

const docs = {
  idDocument: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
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
  getEndpointName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  setEndpointName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  headerText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  setSelectedFile: {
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
  documentRequesting: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  documentError: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  documentLoaded: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  fileRequesting: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  fileError: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  documentGetPayload: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  idDocument: '',
  getEndpointName: '',
  setEndpointName: '',
  documentRequesting: false,
  documentError: false,
  documentLoaded: false,
  fileRequesting: false,
  fileError: false,
}

export default [
  {
    component: Document,
    name: 'Document',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
