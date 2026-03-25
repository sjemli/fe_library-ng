import NavigationDropdown from '.'
import reducer, { REDUCER_NAME } from './reducer'

const docs = {
  menuTitle: {
    knob: {
      knobType: 'textKnob',
    },
    type: 'node',
    leaders: [
      {
        label: '<FormattedMessage />',
        value: 'Text that shows on Menu',
      },
    ],
  },
}

const menuItems = [
  {
    id: 'link1',
    url: '',
    title: 'link 1',
    priority: 50,
  },
  {
    id: 'link2',
    url: '',
    title: 'link 2',
    priority: 60,
  },
]

export default [
  {
    component: NavigationDropdown,
    name: 'NavigationDropdown',
    intl: true,
    url: '/',
    ui: {
      reducer,
      REDUCER_NAME,
      docs,
    },
    props: {
      menuItems,
      menuTitle: 'TEST',
    },
  },
]
