
import ModalWidget from '.'

const docs = {
  className: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  modifiers: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  className: '',
}

export default [
  {
    component: ModalWidget,
    name: 'ModalWidget',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
