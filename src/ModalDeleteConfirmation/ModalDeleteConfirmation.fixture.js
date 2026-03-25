
import ModalDeleteConfirmation from '.'

const docs = {
  confirmHandler: {
    type: 'func',
    knob: {
      knobType: '',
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
  titleClasseName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  titleClasseName: '',
}

export default [
  {
    component: ModalDeleteConfirmation,
    name: 'ModalDeleteConfirmation',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
