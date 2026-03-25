
import Resize from '.'

const docs = {
  onResize: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {

}

export default [
  {
    component: Resize,
    name: 'Resize',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
