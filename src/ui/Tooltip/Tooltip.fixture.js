
import Tooltip from '.'

const docs = {
  tooltipContent: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  placement: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  className: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  align: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  childrenClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  overlayTooltipClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  tooltipContent: '',
  placement: '',
  className: '',
  childrenClassName: '',
  overlayTooltipClassName: '',
}

export default [
  {
    component: Tooltip,
    name: 'Tooltip',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
