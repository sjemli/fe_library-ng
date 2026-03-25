import {
  NavigationResponsiveDropdown,
} from '.'
import reducer, { REDUCER_NAME } from './reducer'

const docs = {
  secondaryMenuHeading: {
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

const responsiveMenuItems = {
  applicationMenu: [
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
  ],
  accountMenu: [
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
  ],
}
export default [
  {
    component: NavigationResponsiveDropdown,
    name: 'NavigationResponsiveDropdown',
    intl: true,
    url: '/',
    ui: {
      docs,
      reducer,
      REDUCER_NAME,
    },
    props: {
      menuItems: responsiveMenuItems,
      secondaryMenuHeading: 'Secondary Menu Heading',
    },
  },
]
