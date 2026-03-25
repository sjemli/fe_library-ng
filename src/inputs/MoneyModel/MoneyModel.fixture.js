
import MoneyModel from '.'

const docs = {
  defaultCurrencyCode: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  currencyOptions: {
    type: 'array',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  formProps: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  value: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onChange: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  modifiers: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  inputClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  addonPlacement: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  onCurrencyChange: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  defaultCurrencyCode: '',
  inputClassName: '',
}

export default [
  {
    component: MoneyModel,
    name: 'MoneyModel',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
