
import ModalClosingConfirmation from '.'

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
    component: ModalClosingConfirmation,
    name: 'ModalClosingConfirmation',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
