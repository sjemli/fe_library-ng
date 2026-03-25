
import Download from '.'

const docs = {
  downloadToken: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  combinedId: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  registerDownloadToken: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  removeDownloadToken: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  downloadURL: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  prolongedToken: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  skipTokenRegistration: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  downloadToken: '',
  combinedId: '',
  skipTokenRegistration: false,
}

export default [
  {
    component: Download,
    name: 'Download',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
