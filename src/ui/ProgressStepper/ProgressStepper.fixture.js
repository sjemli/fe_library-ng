
import ProgressStepper from '.'

const docs = {
  currentStepIndex: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  steps: {
    type: 'arrayOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  currentStepIndex: 0,
}

export default [
  {
    component: ProgressStepper,
    name: 'ProgressStepper',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
