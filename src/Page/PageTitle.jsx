import React from 'react'
import PropTypes from 'prop-types'
import { useIntl } from 'react-intl'
import Helmet from 'react-helmet'

import { isDefined } from '@leveris/library-utils/common'

/**
 * Page helmet title component
 * @param {Object} props
 * @param {string} props.title
 * @param {RactNode} props.heading
 * @param {Object} props.intl
 * @return {ReactElement}
 */
const PageTitle = ({ title, heading }) => {
  const intl = useIntl()

  let headingTitle = process.env.APP_TITLE

  if (typeof heading === 'object' && isDefined(heading.props)) {
    const {
      values,
      id,
      defaultMessage,
      description,
    } = heading.props

    const messageDescription = {
      id,
      defaultMessage,
      description,
    }

    if (id && defaultMessage) {
      headingTitle = intl.formatMessage(messageDescription, values)
    }
  }

  return (
    <Helmet>
      <title>{title || headingTitle}</title>
    </Helmet>
  )
}

PageTitle.propTypes = {
  title: PropTypes.string,
  heading: PropTypes.node,
}

PageTitle.defaultProps = {
  title: undefined,
  heading: undefined,
}

export default PageTitle
