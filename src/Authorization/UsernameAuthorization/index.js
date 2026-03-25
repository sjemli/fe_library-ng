import importedComponent from 'react-imported-component'

const UsernameAuthorization = importedComponent(() => import('./UsernameAuthorization'))

export {
  UsernameAuthorization,
}

export default UsernameAuthorization
