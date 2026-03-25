import React, { Component } from 'react'
import { FormattedMessage } from 'react-intl'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import { getDeviceId } from '@leveris/platform-auth/utils'

import { decorate } from '@leveris/library-utils/common'
import { injectRouter } from '@leveris/platform-router'
import { bindFunction } from '@leveris/library-utils/errors'
import Button from '@leveris/library-button'
import Input from '@leveris/library-input'
import { createBem } from '@leveris/library-utils/bem'

import Form from '@leveris/library-form'

import messages from './messages'
import {
  IB_MOBILE_LOGIN_PROPS,
  IB_MOBILE_LOGIN_FORM_NAME,
} from './constants'

const getClasses = createBem('mobile-login')

/**
 * Mobile login
 */
export class MobileLogin extends Component {

  static propTypes = {
    goTo: PropTypes.func.isRequired,
    deviceId: PropTypes.string,
  }

  static defaultProps = {
    deviceId: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleClickLogin = bindFunction(this.handleClickLogin, this)
    this.handleCreateAccountClick = bindFunction(this.handleCreateAccountClick, this)
  }

  /**
   * Hangle login
   */
  handleClickLogin() {
  }

  /**
   * Create account onClick handler
   */
  handleCreateAccountClick() {
    const {
      goTo,
    } = this.props

    goTo('root.mobileActivation')
  }

  /**
   * Renders Login page
   * @returns {ReactElement}
   */
  render() {
    const {
      deviceId,
    } = this.props

    return (
      <div>
        <div className={getClasses()}>
          <div className={getClasses('container')}>
            <div className={getClasses('box')}>

              <FormattedMessage
                tagName="h1"
                className={getClasses('title')}
                {...messages.title}
              />

              <Form
                formName={IB_MOBILE_LOGIN_FORM_NAME}
                onSubmit={this.handleClickLogin}
              >

                <Input
                  inputName={IB_MOBILE_LOGIN_PROPS.USERNAME}
                  label={<FormattedMessage {...messages.username} />}
                  formOptions={{
                    validationOptions: {
                      required: true,
                    },
                  }}
                />

                <Input
                  inputName={IB_MOBILE_LOGIN_PROPS.DEVICE_ID}
                  label={<FormattedMessage {...messages.deviceId} />}
                  initialValue={deviceId}
                  formOptions={{
                    validationOptions: {
                      required: true,
                    },
                  }}
                />

                <Input
                  inputName={IB_MOBILE_LOGIN_PROPS.DEVICE_SECRET}
                  label={<FormattedMessage {...messages.deviceSecret} />}
                  formOptions={{
                    validationOptions: {
                      required: true,
                    },
                  }}
                />

                <div className={getClasses('footer')}>
                  <Button
                    type="submit"
                    className={getClasses('button', 'submit')}
                    enableOnFormDirty={false}
                  >
                    <FormattedMessage {...messages.loginButton} />
                  </Button>
                </div>

              </Form>
            </div>
          </div>
        </div>

        <div className={getClasses('footer', 'create-account')}>
          <Button
            type="button"
            className={getClasses('button', 'create-account')}
            onClick={this.handleCreateAccountClick}
            option={Button.BUTTON_OPTIONS.SECONDARY}
          >
            <FormattedMessage {...messages.createAccount} />
          </Button>
        </div>

      </div>
    )
  }
}

/**
 * Map state to props
 * @param {Immutable.map} state
 * @returns {Object}
 */
const mapStateToProps = state => {
  return {
    deviceId: getDeviceId(state),
  }
}

export default decorate(
  connect(mapStateToProps, undefined),
  injectRouter
)(MobileLogin)
