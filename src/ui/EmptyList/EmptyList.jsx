import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { objectValues } from '@leveris/library-utils/object'
import { createBem } from '@leveris/library-utils/bem'
import FormattedMessage from '@leveris/library-formatted-message'

import messages from './messages'
import { SIZES, IMAGES } from './constants'

const BLOCK_NAME = 'ldb-lib-empty-list'

const bem = createBem(BLOCK_NAME)

/**
 * Empty list component
 *
 */
export class EmptyList extends PureComponent {
  static IMAGES = IMAGES
  static SIZES = SIZES

  static IMAGES = IMAGES

  static propTypes = {
    titleClassName: PropTypes.string,
    imageClassName: PropTypes.string,
    message: PropTypes.node,
    image: PropTypes.oneOf(objectValues(IMAGES)),
    size: PropTypes.oneOf(objectValues(SIZES)),
    footerAddon: PropTypes.node,
  }

  static defaultProps = {
    titleClassName: '',
    imageClassName: '',
    message: '',
    image: IMAGES.SAD_EMOJI,
    size: SIZES.S,
    footerAddon: '',
  }

  /**
   * Renders empty list
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
      titleClassName,
      imageClassName,
      message,
      image,
      size,
      footerAddon,
    } = this.props

    const blockClassName = composeClassName(
      BLOCK_NAME,
      className
    )

    const titleComposedClassName = composeClassName(
      bem('title'),
      bem('title', size),
      titleClassName
    )

    const imageComposedClassName = composeClassName(
      bem('image'),
      bem('image', size),
      bem('image', image),
      imageClassName
    )

    return (
      <div className={blockClassName}>
        <div className={bem('content')}>
          <div className={imageComposedClassName} />
          <div className={titleComposedClassName}>
            {message || <FormattedMessage {...messages.defaultMessage} />}
          </div>
          <div className={bem('footer-addon')}>
            {footerAddon}
          </div>
        </div>
      </div>
    )
  }
}

export default EmptyList

