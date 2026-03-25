
import FormTable from '.'

const docs = {
  columns: {
    type: 'arrayOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  field: {
    type: 'shape',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  inputName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  type: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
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
  initialValues: {
    type: 'listOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  inputPropsMap: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  prefix: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  itemPropId: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  dynamic: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  showFirstRow: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  disableRemoveLastRow: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  addNewRowTitle: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  actionColumnTitle: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  isItemDeletable: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  prefix: '',
  itemPropId: '',
  dynamic: false,
  showFirstRow: false,
  disableRemoveLastRow: false,
  addNewRowTitle: '',
  actionColumnTitle: '',
}

export default [
  {
    component: FormTable,
    name: 'FormTable',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
