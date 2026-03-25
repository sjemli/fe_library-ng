import { Component } from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { Map } from 'immutable'

import { LIB_AUTH_HINTS } from '../common/enums'
import { LIB_AUTH_HINTS_ITEM_PROPS } from '../common/authorization/constants'

/**
 * OAuth2 authorization step component
 * It redirects to external IDP login page passed through hints
 */
export default class OAuthAuthorization extends Component {
  static propTypes = {
    hints: ImmutablePropTypes.map,
  }

  static defaultProps = {
    hints: Map(),
  }

  /**
   * Did mount lifecycle method
   * Redirects to IDP login page if oauthLoginUrl is present
   */
  componentDidMount() {
    const {
      hints,
    } = this.props

    const properties = hints.get(LIB_AUTH_HINTS_ITEM_PROPS.PROPERTIES)
    const loginUrlProp = properties && properties
      .filter(prop => prop.get('key') === LIB_AUTH_HINTS.OAUTH_LOGIN_URL)
      .get(0)

    if (loginUrlProp) {
      window.location.assign(loginUrlProp.get('value'))
    }
  }

  /**
   * Component's main render method
   * @returns {ReactElement}
   */
  render() {
    return false
  }
}
