import Breadcrumbs from '.'
import reducer, { REDUCER_NAME } from './reducer'

const content = [
  {
    content: 'HOME',
    linkTo: '',
  },
  {
    content: 'PAYMENTS',
    linkTo: '',
  },
  {
    content: 'CREDIT TRANSFER',
    linkTo: '',
  },
]
export default [
  {
    component: Breadcrumbs,
    name: 'Breadcrumbs',
    intl: true,
    url: '/',
    ui: {
      reducer,
      REDUCER_NAME,
    },
    props: {
      content,
    },
  },
]
