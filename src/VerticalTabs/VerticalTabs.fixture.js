
import VerticalTabs from '.'

const docs = {
  tabs: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  active: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  allTabs: {
    type: 'listOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  id: {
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
  children: {
    type: 'listOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  activeTab: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  addTabsGroup: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  removeTabsGroup: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  setActiveTab: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  groupName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  title: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  active: '',
  id: '',
  label: '',
  activeTab: '',
  groupName: '',
  title: '',
}

export default [
  {
    component: VerticalTabs,
    name: 'VerticalTabs',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
