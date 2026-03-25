
import DocumentFilesUploader from '.'

const docs = {
  documentTypes: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  fileTypesUploaderTitle: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  fileTypesUploaderDescription: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  documentTypeSelectDescription: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  documentSelectLabel: {
    type: 'node',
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
  succes: {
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
  documentFileUploadReset: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  documentTypesGet: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  mergedDocTypes: {
    type: 'list',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  fileTypesUploaderTitle: '',
  fileTypesUploaderDescription: '',
  documentTypeSelectDescription: '',
  documentSelectLabel: '',
  method: '',
}

export default [
  {
    component: DocumentFilesUploader,
    name: 'DocumentFilesUploader',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
