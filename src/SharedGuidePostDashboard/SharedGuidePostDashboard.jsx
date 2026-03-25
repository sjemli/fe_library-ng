import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { withRouter } from 'react-router-dom'
import { Switch } from 'react-router'
import { connect } from 'react-redux'

import { messageShape } from '@leveris/library-formatted-message'
import {
  getModuleShared,
  getSharedConfig,
} from '@leveris/platform-shared'
import {
  Route,
  preparePaths,
  flattenPaths,
  AS_CONFIG_ACCESS_DENIED,
} from '@leveris/platform-router'
import { injectRights } from '@leveris/platform-rights'
import {
  navigationDropdownSetActive,
} from '@leveris/library-navigation-dropdown/actions'
import { composeClassName } from '@leveris/library-utils/components'
import { decorate } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'

import GuidePostDashboard from './GuidePostDashboard'
import { BLOCK_NAME, SHARED_SECTION_NAME } from './constants'

const bem = createBem(BLOCK_NAME)

/**
 * Shared guide post dashboard
 * Create guide post dasboard form shared strunture
 */
export class SharedGuidePostDashboard extends Component {
  static propTypes = {
    heading: messageShape.isRequired,
    sharedNamespace: PropTypes.string.isRequired,
    rootPathName: PropTypes.string.isRequired,
    match: PropTypes.object.isRequired,
    navigationDropdownSetActive: PropTypes.func.isRequired,
    hasRights: PropTypes.func.isRequired,
    sharedData: PropTypes.arrayOf(PropTypes.object),
    accessDeniedComponent: PropTypes.elementType,
    sectionName: PropTypes.string,
    sharedPaths: PropTypes.object,
    withRoutes: PropTypes.bool,
    dropdownId: PropTypes.string,
    dropdownItem: PropTypes.string,
    className: PropTypes.string,
    sort: PropTypes.bool,
  }

  static defaultProps = {
    sharedPaths: {},
    sharedData: [],
    withRoutes: false,
    accessDeniedComponent: undefined,
    sectionName: undefined,
    className: undefined,
    dropdownId: '',
    dropdownItem: '',
    sort: undefined,
  }

  /**
   * When did mount set dropdown menu name
   */
  componentDidMount() {
    const {
      dropdownId,
      dropdownItem,
      navigationDropdownSetActive,
      withRoutes,
    } = this.props

    if (withRoutes) {
      navigationDropdownSetActive(dropdownId, dropdownItem)
    }
  }

  /**
   * When did unmount unset dropdown menu name
   */
  componentWillUnmount() {
    const {
      dropdownId,
      navigationDropdownSetActive,
      withRoutes,
    } = this.props

    if (withRoutes) {
      navigationDropdownSetActive(dropdownId, undefined)
    }
  }

  /**
   * Render routes
   * @param {Object} paths
   * @return {Array.<ReactElement>}
   */
  renderRoutes(paths) {
    return Object.keys(paths).map(key => {
      const path = paths[key]

      return (<Route key={key} {...path} />)
    })
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      heading,
      sharedData,
      sharedPaths,
      rootPathName,
      match,
      className,
      withRoutes,
      hasRights,
      accessDeniedComponent,
      sort,
    } = this.props

    const guidePostDashboardProps = {
      data: sharedData,
      rootPathName,
      heading,
      className: bem('dashboard'),
      sort,
    }

    if (withRoutes) {
      // Put initial dashboard to paths
      sharedPaths['SharedGuidePostDashboard.initial.route'] = {
        component: GuidePostDashboard,
        path: '/',
        props: guidePostDashboardProps,
      }

      const classes = composeClassName(bem(), className)
      const paths = preparePaths(flattenPaths(sharedPaths), match, hasRights, accessDeniedComponent)

      return (
        <div className={classes}>
          <Switch>
            {this.renderRoutes(paths)}
          </Switch>
        </div>
      )
    } else {
      return (
        <GuidePostDashboard
          {...guidePostDashboardProps}
        />
      )
    }
  }
}

/**
 * Map reduce state to react props
 * @param {Object} state
 * @param {Object} ownProps
 * @return {Object}
 */
const mapStateToProps = (state, ownProps) => {
  const sectionName = ownProps.sectionName || SHARED_SECTION_NAME

  const {
    paths,
    sharedNamespace,
    guidPostData,
  } = ownProps

  return {
    sharedPaths: paths || getModuleShared(state, sharedNamespace, 'paths'),
    sharedData: guidPostData || getModuleShared(state, sharedNamespace, sectionName),
    accessDeniedComponent: getSharedConfig(state, AS_CONFIG_ACCESS_DENIED),
  }
}

const mapDispatchToState = {
  navigationDropdownSetActive,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToState),
  injectRights,
  withRouter,
)(SharedGuidePostDashboard)
