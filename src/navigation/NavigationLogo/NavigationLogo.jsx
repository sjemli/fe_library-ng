import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import { useLocation } from 'react-router'

import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import { Link } from '@leveris/platform-router'

import './NavigationLogo.scss'

const BASE_CLASS_NAME = 'navigation-logo'
const bem = createBem(BASE_CLASS_NAME)

/**
 * Navigation logo
 * @param {Object} props
 * @param {String} props.src
 * @param {String} props.linkTo
 * @param {String} props.className
 * @param {String} props.imageClassName
 * @return {ReactElement}
 */
const NavigationLogo = ({ src, alt, linkTo, className, imageClassName, ...props }) => {

  const { pathname } = useLocation()
  const ref = useRef()

  // focus logo on location change
  useEffect(() => {
    ref.current.focus()
  }, [pathname])

  const classes = composeClassName(
    BASE_CLASS_NAME,
    className
  )

  const imageClasses = composeClassName(
    bem('image'),
    imageClassName,
  )

  return (
    <div className={classes}>
      {linkTo &&
          <Link to={linkTo} {...props}
            anchorRef={ref}
          >
            <img
              className={imageClasses}
              src={src}
              alt={alt}
            />
          </Link>
      }

      {!linkTo &&
          <img
            className={imageClasses}
            src={src}
            alt={alt}
          />
      }
    </div>
  )
}

NavigationLogo.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string,
  linkTo: PropTypes.string,
  className: PropTypes.string,
  imageClassName: PropTypes.string,
}

NavigationLogo.defaultProps = {
  alt: undefined,
  linkTo: undefined,
  className: undefined,
  imageClassName: undefined,
}

export default NavigationLogo
