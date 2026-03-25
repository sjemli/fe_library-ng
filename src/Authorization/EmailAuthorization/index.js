import importedComponent from 'react-imported-component'

import './EmailAuthorization.scss'
const EmailAuthorization = importedComponent(() => import('./EmailAuthorization'))

export {
  EmailAuthorization,
}

export default EmailAuthorization
