
import FormattedMoneyModel from '.'

const docs = {
  value: {
    type: 'isRequired',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  defaultAmount: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  defaultCurrencyCode: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  defaultAmount: 0,
  defaultCurrencyCode: '',
}

export default [
  {
    component: FormattedMoneyModel,
    name: 'FormattedMoneyModel',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
