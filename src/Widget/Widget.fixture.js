
import Widget from '.'

const docs = {
  blockName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  title: {
    type: 'node',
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
  contentClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  footerClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  headingClassName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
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
  footerButtons: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  hideBorderLine: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  showTitleIcon: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  showTooltip: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  loading: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  nodeAfterTitle: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  error: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  onRefresh: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  withHeadingBackground: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  blockName: '',
  title: '',
  className: '',
  contentClassName: '',
  footerClassName: '',
  headingClassName: '',
  footerButtons: '',
  hideBorderLine: false,
  showTitleIcon: false,
  showTooltip: false,
  loading: false,
  nodeAfterTitle: '',
  error: false,
  withHeadingBackground: false,
}

export default [
  {
    component: Widget,
    name: 'Widget',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
