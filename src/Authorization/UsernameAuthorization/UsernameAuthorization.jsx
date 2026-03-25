import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { createBem } from '@leveris/library-utils/bem'
import Input from '@leveris/library-input'
import ConnectedField from '@leveris/library-connected-field'
import FormattedMessage from '@leveris/library-formatted-message'

import { LIB_AUTH_DETAIL_TYPE } from '../common/enums'

import messages from './messages'

const bem = createBem('auth-username-authorization')

/**
 * Username authorization security detail component
 */
export default class UsernameAuthorization extends Component {
  static propTypes = {
    initialValue: PropTypes.string,
  }

  static defaultProps = {
    initialValue: undefined,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      initialValue,
      ...props
    } = this.props

    return (
      <ConnectedField
        {...props}
        key={LIB_AUTH_DETAIL_TYPE.USERNAME}
        inputName={LIB_AUTH_DETAIL_TYPE.USERNAME}
        inputComponent={Input}
        label={<FormattedMessage {...messages.fieldLabel} />}
        groupClassName={bem()}
        value={initialValue}
        modifiers={[
          Input.WIDTH_MODIFIER.FULL,
        ]}
        formOptions={{
          validationOptions: {
            required: true,
            requiredMessage: messages.inputRequiredMessage,
          },
        }}
      />
    )
  }
}
