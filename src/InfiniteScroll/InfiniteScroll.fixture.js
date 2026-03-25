
import InfiniteScroll from '.'

const docs = {
  onLoadMore: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  pageStart: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  hasMore: {
    type: 'bool',
    knob: {
      knobType: 'checkboxKnob',
    },
    leaders: [
    ],
  },
  threshold: {
    type: 'number',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  loader: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
  children: {
    type: 'node',
    knob: {
      knobType: 'textKnob',
    },
    leaders: [
    ],
  },
}

const props = {
  pageStart: 0,
  hasMore: false,
  threshold: 0,
  loader: '',
  children: '',
}

export default [
  {
    component: InfiniteScroll,
    name: 'InfiniteScroll',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
