
import EventsWidget from '.'

const docs = {
  searchEndpoint: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  searchEndpointParams: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  getEndpoint: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  getEndpointParams: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  entityTypesEndpoint: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  entityTypesEndpointParams: {
    type: 'object',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  getEventTypes: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  resetEventTypes: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  entityType: {
    type: 'string',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  entityId: {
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
  typesRequesting: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  typesLoaded: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  typesError: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  types: {
    type: 'mapOf',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {
  entityType: '',
  entityId: '',
  title: '',
  typesRequesting: false,
  typesLoaded: false,
  typesError: false,
}

export default [
  {
    component: EventsWidget,
    name: 'EventsWidget',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
