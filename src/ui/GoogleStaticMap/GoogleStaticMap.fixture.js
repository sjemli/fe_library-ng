
import GoogleStaticMap from '.'

const docs = {
  streetName: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  streetNumber: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  city: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  postCode: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  openMap: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  token: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  zoom: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  scale: {
    type: 'oneOfType',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  width: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  height: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  markers: {
    type: 'arrayOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  mapType: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  format: {
    type: 'oneOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  streetName: '',
  city: '',
  postCode: '',
  openMap: false,
  token: '',
  zoom: 0,
  width: 0,
  height: 0,
}

export default [
  {
    component: GoogleStaticMap,
    name: 'GoogleStaticMap',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
