
import Breadcrumbs from '.'

const docs = {
  menus: {
    type: 'map',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  menuName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  content: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  push: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  menuName: '',
}

export default [
  {
    component: Breadcrumbs,
    name: 'Breadcrumbs',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
