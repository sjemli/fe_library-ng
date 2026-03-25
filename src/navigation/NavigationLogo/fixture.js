import NavigationLogo from '.'

export default [
  {
    component: NavigationLogo,
    name: 'NavigationLogo',
    intl: true,
    url: '/',
    ui: true,
    props: {
      src: require('@leveris/library-common/assets/leveris-logo-full.svg'),
      linkTo: '',
    },
  },
]
