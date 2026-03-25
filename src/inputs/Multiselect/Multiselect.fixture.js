
import Multiselect from '.'

const docs = {
  formProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  label: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  secondaryLabel: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  inputClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  labelClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  secondaryLabelClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  groupClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  validationClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  noValidation: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  options: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onChange: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onBlur: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onFocus: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  renderValue: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  dynamicOptions: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  showSelectAll: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  selectAllLabel: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  modifiers: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  withSearch: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  onlySingleValue: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  label: '',
  secondaryLabel: '',
  inputClassName: '',
  labelClassName: '',
  secondaryLabelClassName: '',
  groupClassName: '',
  validationClassName: '',
  noValidation: false,
  dynamicOptions: false,
  showSelectAll: false,
  selectAllLabel: '',
  withSearch: false,
  onlySingleValue: false,
}

export default [
  {
    component: Multiselect,
    name: 'Multiselect',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
