import { LIB_AUTH_DETAIL_TYPE } from './common/enums'
import SMSAuthorization from './SMSAuthorization'
import PasswordAuthorization from './PasswordAuthorization'
import UsernameAuthorization from './UsernameAuthorization'
import EmailAuthorization from './EmailAuthorization'
import OAuthAuthorization from './OAuthAuthorization'

export const MODULE_NAME = 'lib-authorization'

export const LIB_AUTH_SECURITY_DETAILS = {
  [LIB_AUTH_DETAIL_TYPE.SMS]: SMSAuthorization,
  [LIB_AUTH_DETAIL_TYPE.PWD]: PasswordAuthorization,
  [LIB_AUTH_DETAIL_TYPE.USERNAME]: UsernameAuthorization,
  [LIB_AUTH_DETAIL_TYPE.EMAIL]: EmailAuthorization,
  [LIB_AUTH_DETAIL_TYPE.OAUTH]: OAuthAuthorization,
}
