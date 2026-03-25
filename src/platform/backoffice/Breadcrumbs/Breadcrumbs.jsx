import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { injectShared } from '@leveris/platform-shared'

import LibBreadcrumbs from '@leveris/library-breadcrumbs'

import { LDB_BO_APPLICATION } from '../constants/modules'
import { SECTION_NAME } from './constants'
import messages from './messages'

/**
 * Breadcrumbs
 */
export class Breadcrumbs extends Component {
  static propTypes = {
    [SECTION_NAME]: PropTypes.object,
    customBreadcrumbsMessages: PropTypes.object,
  }

  static defaultProps = {
    [SECTION_NAME]: undefined,
    customBreadcrumbsMessages: {},
  }

  /**
   * Renders backoffice layout
   * @returns {ReactElement}
   */
  render() {
    const {
      [SECTION_NAME]: sharedMessages = {},
      customBreadcrumbsMessages,
    } = this.props

    return (
      <LibBreadcrumbs
        customBreadcrumbsMessages={{
          ...messages,
          ...sharedMessages,
          ...customBreadcrumbsMessages,
        }}
      />
    )
  }
}

export default injectShared(LDB_BO_APPLICATION, [ SECTION_NAME ])(Breadcrumbs)
