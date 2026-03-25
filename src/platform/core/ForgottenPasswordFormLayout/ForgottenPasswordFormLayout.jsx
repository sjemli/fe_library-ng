import React from 'react'

import { createBem } from '@leveris/library-utils/bem'

import LoginFormLayout from '../LoginFormLayout'

import messages from './messages'

const BLOCK_NAME = 'ldb-forgotten-password-form-layout'
const bem = createBem(BLOCK_NAME)

/**
 * Forgotten password form layout for LDB BACKOFFICE
 *
 * @param {Object} props
 * @returns {ReactElement}
 */
export const ForgottenPasswordFormLayout = props => (
  <LoginFormLayout
    titleMessage={messages.title}
    className={bem()}
  >
    {props.children}
  </LoginFormLayout>
)

export default ForgottenPasswordFormLayout
