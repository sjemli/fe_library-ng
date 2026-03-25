import React, { Component } from 'react'
import PropTypes from 'prop-types'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { connect } from 'react-redux'
import { Map, Iterable } from 'immutable'

import { injectRouter } from '@leveris/platform-router'

import { decorate, isDefined, isFunction } from '@leveris/library-utils/common'
import {
  composeClassName,
  composeModifiersClassName,
} from '@leveris/library-utils/components'

import {
  MODIFIERS,
} from './constants'

import { REDUCER_NAME } from './reducer'

import {
  setTabsActive,
  setTabsPrevious,
  resetTabs,
  resetTabsActive,
} from './actions'

const BLOCK_NAME = 'tabs'

/**
 * Exports tabs
 *
 * @example
 *
 *    // receives id of the tab and optional payload if defined
 *    handleSelectTab(id, payload) {
 *      ...
 *    }
 *
 *    // tab specification, id, label,
 *    // whether is selected as default or not and optional badge count
 *    // additionally there is optional payload to pass additional values
 *    const tabs = [
 *      {
 *        id: DIRECT_DEBIT_STATES.NEW,
 *        label: <FormattedMessage {...messages.tabStateNew} />,
 *        default: true,
 *        badge: counts.get(DIRECT_DEBIT_STATES.NEW),
 *      },
 *      {
 *        id: DIRECT_DEBIT_STATES.READY_FOR_EXPORT,
 *        label: <FormattedMessage {...messages.tabStateReadyForExport} />,
 *        badge: counts.get(DIRECT_DEBIT_STATES.READY_FOR_EXPORT),
 *      },
 *    ]
 *
 *    <Tabs
 *      name="pay-direct-debit-export-state"
 *      className={`${BLOCK_NAME}__tabs`}
 *      tabs={tabs}
 *      onSelect={this.handleSelectTab}
 *      // optional modifier for rebranding
 *      modifiers={MODIFIERS.DARK_BACKGROUND}
 *    />
 *
 * Properties:
 *
 * saveLastTab  - use to return to last visited tab (only when current url is part of previous url)
 * disableTabs - disable all tabs - can not navigate among tabs when disabled
 *
 */
export class Tabs extends Component {
  static MODIFIERS = MODIFIERS

  static propTypes = {
    name: PropTypes.string.isRequired,
    tabs: PropTypes.array,
    active: ImmutablePropTypes.map,
    setTabsActive: PropTypes.func.isRequired,
    previous: ImmutablePropTypes.map,
    setTabsPrevious: PropTypes.func.isRequired,
    resetTabs: PropTypes.func.isRequired,
    resetTabsActive: PropTypes.func.isRequired,
    onSelect: PropTypes.func,
    previousLocation: PropTypes.string,
    currentLocation: PropTypes.string,
    saveLastTab: PropTypes.bool,
    disableTabs: PropTypes.bool,
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
  };

  static defaultProps = {
    tabs: [],
    active: Map(),
    previous: Map(),
    onSelect: undefined,
    previousLocation: undefined,
    currentLocation: undefined,
    saveLastTab: false,
    disableTabs: false,
    modifiers: undefined,
  };

  /**
   * Set default tab
   */
  componentDidMount() {
    const {
      tabs,
      name,
      previous,
      resetTabs,
      saveLastTab,
    } = this.props

    var defaultTab

    if (saveLastTab
      && isDefined(previous)
      && Iterable.isIterable(previous)
      && (previous.size > 0)
      && this.shouldLoadPreviousTab()) {
      //if returning from detail (same base URL) set last visited tab active
      defaultTab = previous.toJS()
    } else {
      //otherwise reset stored tabs and use default tab as active
      resetTabs(name)
      defaultTab = tabs.find(tab => tab.default)
    }

    if (defaultTab) {
      this.setActiveTab(defaultTab.id, defaultTab.payload, false)
    }
  }

  /**
   * Reset tabs when component is unmounted
   */
  componentWillUnmount() {
    const {
      active,
      name,
      resetTabsActive,
      setTabsPrevious,
    } = this.props

    //store active tab name as tab history
    if (active) {
      setTabsPrevious(name, active.get('id'), active.get('payload'))
    }

    resetTabsActive(name)
  }

  /**
   * Reset stored previous tab if not going back from detail (with the same URL base)
   *
   * @return {bool}
   */
  shouldLoadPreviousTab() {
    const {
      previousLocation,
      currentLocation,
    } = this.props

    return (previousLocation.indexOf(currentLocation) === 0)
  }

  /**
   * Set active tab
   * @param {String} id
   * @param {Object?} payload
   * @param {bool} setPrevious
   */
  setActiveTab(id, payload, setPrevious = true) {
    const {
      name,
      setTabsActive,
      onSelect,
      active,
      setTabsPrevious,
      disableTabs,
    } = this.props

    if (disableTabs) {
      return
    }

    setTabsActive(name, id, payload)
    const isActive = id === (isDefined(active) && active.get('id'))

    if (isFunction(onSelect) && isActive === false) {
      onSelect(id, payload)
    }

    if (setPrevious) {
      //store active tab name as tab history
      setTabsPrevious(name, id, payload)
    }
  }

  /**
   * Renders tabs
   *
   * @returns {Array.<ReactElement>}
   */
  renderTabs() {
    const {
      tabs,
      name,
      active,
      disableTabs,
      modifiers,
    } = this.props

    if (!tabs) {
      return null
    }

    return tabs.map(tab => {
      const isActive = tab.id === (isDefined(active) && active.get('id'))
      const hasBadge = isDefined(tab.badge)

      const tabBaseClassName = modifiers
        ? composeModifiersClassName(`${BLOCK_NAME}__tab`, modifiers)
        : `${BLOCK_NAME}__tab`
      const disabledClassName = disableTabs ? `${tabBaseClassName}_disabled` : ''
      const className = composeClassName(
        tabBaseClassName,
        disabledClassName,
        isActive && `${tabBaseClassName}_active`,
        tab.className,
      )
      const badgeBaseClassName = modifiers
        ? composeModifiersClassName(`${BLOCK_NAME}__badge`, modifiers)
        : `${BLOCK_NAME}__badge`

      return (
        <div
          className={className}
          key={`tab_${name}_${tab.id}`}
          onClick={() => this.setActiveTab(tab.id, tab.payload)}
        >
          <span className={`${BLOCK_NAME}__label`}>
            {tab.label}
          </span>
          {hasBadge &&
            <span className={badgeBaseClassName}>
              {tab.badge}
            </span>
          }
        </div>
      )
    })
  }

  /**
   * Renders tabs
   * @returns {ReactElement}
   */
  render() {
    const {
      className,
    } = this.props

    return (
      <div className={composeClassName(BLOCK_NAME, className)}>
        {this.renderTabs()}
      </div>
    )

  }
}

/**
 * Map redux state to props
 * @param {Object} state
 * @param {Object} props
 * @return {Object}
 */
const mapStateToProps = (state, props) => {
  const tabs = state.library[REDUCER_NAME]

  return {
    active: tabs.getIn([props.name, 'active']),
    previous: tabs.getIn([props.name, 'previous']),
  }
}

const mapDispatchToProps = {
  setTabsActive,
  setTabsPrevious,
  resetTabs,
  resetTabsActive,
}

export default decorate(
  connect(mapStateToProps, mapDispatchToProps),
  injectRouter,
)(Tabs)
