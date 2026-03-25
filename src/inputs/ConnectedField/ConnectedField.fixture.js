
import ConnectedField from '.'

const docs = {
  formOptions: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  inputComponent: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  inputRef: {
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
    component: ConnectedField,
    name: 'ConnectedField',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
