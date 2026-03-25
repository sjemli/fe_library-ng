import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import Email from '@leveris/library-formatted-email'
import AvatarPlaceholder from '@leveris/library-ui-avatar-placeholder'
import IconText from '@leveris/library-ui-icon-text'
import Pill from '@leveris/library-ui-pill'
import Anchor from '@leveris/library-anchor'
import { injectRouter } from '@leveris/platform-router'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { composeClassName } from '@leveris/library-utils/components'
import { PATH_NAMES } from '@leveris/platform-backoffice/navigation'

import { LIB_LEGAL_TYPE } from './constants'
import messages from './messages'

const BLOCK_NAME = 'ldb-bo-customer-detail'
const bem = createBem(BLOCK_NAME)

/**
 * Customer detail component
 */
export class CustomerDetail extends PureComponent {
  static propTypes = {
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    goTo: PropTypes.func.isRequired,
    linkTo: PropTypes.func.isRequired,
    gender: PropTypes.string,
    legalType: PropTypes.string,
    email: PropTypes.string,
    phone: PropTypes.string,
    deceased: PropTypes.bool,
    showAvatar: PropTypes.bool,
    nameClassName: PropTypes.string,
    className: PropTypes.string,
    additionalPills: PropTypes.arrayOf(
      PropTypes.shape({
        modifiers: PropTypes.array,
        content: PropTypes.node,
      })
    ),
  }

  static defaultProps = {
    className: undefined,
    nameClassName: undefined,
    email: '',
    phone: '',
    deceased: false,
    gender: 'U',
    legalType: LIB_LEGAL_TYPE.INDIVIDUAL,
    showAvatar: false,
    additionalPills: [],
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleNameClick = bindFunction(this.handleNameClick, this)
  }

  /**
   * Handle click on name link
   * @param {SyntheticEvent} event
   */
  handleNameClick(event) {
    const {
      goTo,
      id,
    } = this.props

    event.preventDefault()
    goTo(
      `${PATH_NAMES.SINGLE_VIEW_OF_CUSTOMER}.partyDetail`,
      { idCif: id }
    )
  }

  /**
   * Render pill
   * @param {Object} pill
   * @param {Array} pill.modifiers
   * @param {ReactNode} pill.content
   * @param {Number} index
   * @return {ReactElement}
   */
  renderPill(pill, index) {
    const {
      modifiers = [],
      content,
      ...rest
    } = pill

    return (
      <Pill
        key={index}
        modifiers={[
          Pill.SIZE_MODIFIER.M,
          ...modifiers,
        ]}
        {...rest}
      >
        {content}
      </Pill>
    )
  }

  /**
   * Render additional pills
   * @param {Array} additionalPills
   * @return {ReactElement}
   */
  renderAdditionalPills(additionalPills) {
    return additionalPills.map(this.renderPill)
  }

  /**
   * Avatar renderer
   * @return {ReactNode}
   */
  renderAvatar() {
    const {
      showAvatar,
      legalType,
      gender,
    } = this.props
    if (showAvatar === false) {
      return false
    }
    let placeholder = AvatarPlaceholder.PLACEHOLDERS[legalType]

    if (legalType === LIB_LEGAL_TYPE.INDIVIDUAL) {
      placeholder = AvatarPlaceholder.PLACEHOLDERS[gender]
    }

    return (
      <AvatarPlaceholder
        className={bem('avatar', [ legalType, gender ])}
        placeholder={placeholder}
      />
    )
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      id,
      name,
      email,
      phone,
      linkTo,
      deceased,
      showAvatar,
      nameClassName,
      className,
      additionalPills,
    } = this.props

    const blockClassName = composeClassName(
      BLOCK_NAME,
      className
    )

    const baseNameClassName = composeClassName(
      bem('name'),
      nameClassName
    )

    const link = linkTo(`${PATH_NAMES.SINGLE_VIEW_OF_CUSTOMER}.partyDetail`, { idCif: id })
    const title = link
      ? (
        <Anchor
          href={link !== ''  ? link : undefined}
          onClick={this.handleNameClick}
        >
          {name}
        </Anchor>
      )
      : name

    return (
      <div
        className={blockClassName}
      >
        {this.renderAvatar()}
        <div className={showAvatar ? bem('contact', 'avatar') : bem('contact')}>
          <div className={baseNameClassName}>
            {title}
          </div>
          {deceased &&
            <Pill
              modifiers={[
                Pill.SIZE_MODIFIER.M,
                Pill.COLOR_MODIFIER.BLACK,
              ]}
            >
              <FormattedMessage {...messages.deceased} />
            </Pill>
          }
          {this.renderAdditionalPills(additionalPills)}
          {email &&
            <IconText
              className={bem('email')}
              icon={IconText.ICONS.EMAIL}
            >
              <Email
                className={bem('link', 'email')}
                value={email}
              />
            </IconText>
          }
          {phone &&
            <IconText
              className={bem('phone')}
              icon={IconText.ICONS.PHONE}
            >
              <Anchor
                className={bem('link', 'phone')}
                href={`tel:${phone}`}
              >
                {phone}
              </Anchor>
            </IconText>
          }
        </div>
      </div>
    )
  }
}

export default injectRouter(CustomerDetail)
