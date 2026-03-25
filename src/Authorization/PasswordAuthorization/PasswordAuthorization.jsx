import React, { Component } from 'react'
import ImmutablePropTypes from 'react-immutable-proptypes'

import { createBem } from '@leveris/library-utils/bem'
import commonMessages from '@leveris/library-common/messages/common'
import Password from '@leveris/library-password'
import FormattedMessage from '@leveris/library-formatted-message'
import { bindFunction } from '@leveris/library-utils/errors'
import ConnectedField from '@leveris/library-connected-field'

import { LIB_AUTH_DETAIL_TYPE } from '../common/enums'

import messages from './messages'

const bem = createBem('auth-password-authorization')

/**
 * Password authorization form component
 */
export class PasswordAuthorization extends Component {

  static propTypes = {
    hints: ImmutablePropTypes.map,
  }

  static defaultProps = {
    hints: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.passwordRef = React.createRef()
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      ...props
    } = this.props

    return (
      <ConnectedField
        {...props}
        key={LIB_AUTH_DETAIL_TYPE.PWD}
        inputComponent={Password}
        inputName={LIB_AUTH_DETAIL_TYPE.PWD}
        formOptions={{
          validationOptions: {
            required: true,
            requiredMessage: messages.inputRequiredMessage,
          },
          getValue: bindFunction(() => this.passwordRef.current.getValue(), this),
          incognito: true,
        }}
        label={<FormattedMessage {...commonMessages.password} />}
        groupClassName={bem('password')}
        autoComplete="off"
        inputRef={this.passwordRef}
      />
    )
  }
}

export default PasswordAuthorization
