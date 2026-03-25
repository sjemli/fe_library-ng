
import DocumentTypeSelect from '.'

const docs = {
  onDocumentTypeSelect: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  documentTypes: {
    type: 'arrayOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  key: {
    type: 'string',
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
  selectLabel: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  key: '',
  description: '',
  selectLabel: '',
}

export default [
  {
    component: DocumentTypeSelect,
    name: 'DocumentTypeSelect',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
