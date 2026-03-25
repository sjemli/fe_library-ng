
import Tabs from '.'

const docs = {
  name: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  tabs: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  active: {
    type: 'map',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  setTabsActive: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  previous: {
    type: 'map',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  setTabsPrevious: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  resetTabs: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  resetTabsActive: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onSelect: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  previousLocation: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  currentLocation: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  saveLastTab: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  disableTabs: {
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
  previousLocation: '',
  currentLocation: '',
  saveLastTab: false,
  disableTabs: false,
}

export default [
  {
    component: Tabs,
    name: 'Tabs',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
