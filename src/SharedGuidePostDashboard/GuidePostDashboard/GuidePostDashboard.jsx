import React, { Component } from 'react'
import PropTypes from 'prop-types'

import GuidePost from '@leveris/library-guidepost'
import Page from '@leveris/library-page'
import FormattedMessage, { messageShape } from '@leveris/library-formatted-message'
import { injectRights } from '@leveris/platform-rights'
import { decorate, isIntlMessage } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'

import { parseGuidePostList } from '../utils'

const bem = createBem('lib-guide-post-dashboard')

/**
 * Guide post dashboard component
 */
export class GuidePostDashboard extends Component {
  static propTypes = {
    rootPathName: PropTypes.string.isRequired,
    heading: messageShape.isRequired,
    data: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      title: messageShape.isRequired,
      description: messageShape,
    })),
    hasRights: PropTypes.func.isRequired,
    sort: PropTypes.bool,
  }

  static defaultProps = {
    data: [],
    sort: undefined,
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      hasRights,
      rootPathName,
      heading,
      data = [],
      className,
      sort,
    } = this.props

    const guidePostList = parseGuidePostList(data, rootPathName, hasRights)
    const pageProps = {
      baseClassName: composeClassName(className, bem()),
      heading: isIntlMessage(heading) && <FormattedMessage {...heading} tagName="h1" />,
    }

    return (
      <Page
        {...pageProps}
      >
        <GuidePost
          menuItems={guidePostList}
          sort={sort}
        />
      </Page>
    )
  }
}

export default decorate(
  injectRights,
)(GuidePostDashboard)
