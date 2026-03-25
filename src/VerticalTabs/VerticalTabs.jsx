import React, { Component, Children } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { List } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { withRouter } from 'react-router-dom'

import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'

import {
  BASE_CLASS_NAME,
} from './constants'
import { REDUCER_NAME } from './reducer'
import {
  addTabsGroup,
  removeTabsGroup,
  setActiveTab,
} from './actions'

/**
 * Vertical tab navigation with content placed on the side
 */
export class VerticalTabs extends Component {

  static propTypes = {
    tabs: PropTypes.array,
    active: PropTypes.string,
    allTabs: ImmutablePropTypes.listOf(ImmutablePropTypes.mapContains({
      id: PropTypes.string,
      label: PropTypes.node,
      children: ImmutablePropTypes.listOf(ImmutablePropTypes.map),
    })).isRequired,
    activeTab: PropTypes.string,
    addTabsGroup: PropTypes.func,
    removeTabsGroup: PropTypes.func,
    setActiveTab: PropTypes.func,
    groupName: PropTypes.string,
    title: PropTypes.node,
  }

  static defaultProps = {
    tabs: [],
    active: '',
    activeTab: '',
    addTabsGroup: () => {},
    removeTabsGroup: () => {},
    setActiveTab: () => {},
    groupName: '',
    title: undefined,
  }

  /**
   * Add tabs group to the store
   */
  componentDidMount() {
    const {
      addTabsGroup,
      groupName,
      tabs,
      active,
    } = this.props

    if (groupName && Array.isArray(tabs) && tabs.length > 0) {
      addTabsGroup(groupName, tabs, active)
    }
  }

  /**
   * Remove tabs group from the store
   */
  componentWillUnmount() {
    const {
      removeTabsGroup,
      groupName,
    } = this.props

    removeTabsGroup(groupName)
  }

  /**
   * Set active tab
   * @param {string} id
   */
  setActiveTab(id) {
    const {
      groupName,
      setActiveTab,
    } = this.props

    setActiveTab(groupName, id)
  }

  /**
   * Render tabs
   *
   * @param {Immutable.list} tabs
   * @param {string} activeTab
   * @param {number} level
   * @return {Array}
   */
  renderTabs(tabs, activeTab, level = 0) {

    return tabs.reduce((reduced, tab) => {
      const id = tab.get('id')
      const label = tab.get('label')
      const children = tab.get('children')

      const classes = composeClassName(
        `${BASE_CLASS_NAME}__tab`,
        `${BASE_CLASS_NAME}__tab_${id}`,
        `${BASE_CLASS_NAME}__tab_level-${level}`,
        id === activeTab ? `${BASE_CLASS_NAME}__tab_active` : '',
      )


      reduced.push((
        <div
          className={classes}
          key={id}
          onClick={bindFunction(this.setActiveTab, this, id)}
        >
          {label}
        </div>
      ))

      if (children && (children.size > 0)) {
        reduced = reduced.concat(this.renderTabs(children, activeTab, level + 1))
      }

      return reduced
    }, [])
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      children,
      allTabs,
      activeTab,
      title,
    } = this.props

    const updatedChildren = Children.map(children, child =>
      React.cloneElement(child, {
        activeTab,
      })
    )

    return (
      <div className={BASE_CLASS_NAME}>
        <div className={`${BASE_CLASS_NAME}__container_tabs`}>
          {title}
          {this.renderTabs(allTabs, activeTab)}
        </div>
        <div className={`${BASE_CLASS_NAME}__container_children`}>
          {updatedChildren}
        </div>
      </div>
    )
  }
}

export default withRouter(connect((state, props) => {
  const tabsStore = state.library[REDUCER_NAME]
  const groupName = props.groupName

  return {
    allTabs: tabsStore.getIn([groupName, 'tabs'], List()),
    activeTab: tabsStore.getIn([groupName, 'active'], ''),
  }
}, {
  addTabsGroup,
  removeTabsGroup,
  setActiveTab,
})(VerticalTabs))
