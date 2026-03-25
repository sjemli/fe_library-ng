import NavigationMenu from '.'
import reducer, { REDUCER_NAME } from './reducer'

export default [
  {
    component: NavigationMenu,
    name: 'NavigationMenu',
    intl: true,
    url: '/',
    ui: {
      reducer,
      REDUCER_NAME,
    },
    props: {
    },
  },
]
