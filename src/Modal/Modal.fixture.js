
import Modal from '.'

const docs = {
  id: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  hideModal: {
    type: 'func',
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
  dismissButtonText: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  dismissShowSymbol: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  dismissSymbol: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  dismissButtonClass: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  sectionHeader: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  headerClassName: {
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
  headerTextSize: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  setModalScope: {
    type: 'func',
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
  overlayColor: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  size: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  system: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  subheaderClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  subheaderText: {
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
  dismissButton: false,
  dismissShowSymbol: false,
  dismissButtonClass: '',
  sectionHeader: false,
  headerClassName: '',
  system: false,
  subheaderClassName: '',
}

export default [
  {
    component: Modal,
    name: 'Modal',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
