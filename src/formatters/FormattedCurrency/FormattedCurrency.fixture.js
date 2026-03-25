
import FormattedCurrency from '.'

const docs = {
  tagName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  value: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  currency: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  listOfCurrencies: {
    type: 'map',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  hideFractions: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  defaultOutput: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  splitToElements: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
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
}

const props = {
  tagName: '',
  currency: '',
  hideFractions: false,
  defaultOutput: false,
  splitToElements: false,
}

export default [
  {
    component: FormattedCurrency,
    name: 'FormattedCurrency',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
