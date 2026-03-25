
import Notifications from '.'

const docs = {
  notifications: {
    type: 'orderedMap',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  removeNotification: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  removeNotifications: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
  deferNotificationRemoval: {
    type: 'func',
    knob: {
      knobType: '',
    },
    leaders: [
    ],
  },
}

const props = {

}

export default [
  {
    component: Notifications,
    name: 'Notifications',
    intl: true,
    url: '/',
    ui: {
      docs,
    },
    props,
    generated: true,
  },
]
