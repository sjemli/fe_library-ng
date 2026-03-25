
import NavigationMenu from '.'

const docs = {
  activeItem: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  items: {
    type: 'list',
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
  activeItem: '',
}

export default [
  {
    component: NavigationMenu,
    name: 'NavigationMenu',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
