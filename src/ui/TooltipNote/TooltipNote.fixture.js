
import TooltipNote from '.'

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
  tooltipContentClassName: {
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
  tooltipContentClassName: '',
  overlayTooltipClassName: '',
}

export default [
  {
    component: TooltipNote,
    name: 'TooltipNote',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
