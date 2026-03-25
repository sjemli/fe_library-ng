
import LoadStatus from '.'

const docs = {
  loading: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  error: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  onRefresh: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  refreshLinkMessage: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  errorMessage: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  pageStatus: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  searchStatus: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  widgetStatus: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  loading: false,
  error: false,
  refreshLinkMessage: '',
  errorMessage: '',
  pageStatus: false,
  searchStatus: false,
  widgetStatus: false,
}

export default [
  {
    component: LoadStatus,
    name: 'LoadStatus',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
