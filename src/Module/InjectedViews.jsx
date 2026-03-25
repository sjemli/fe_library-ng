import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'

import Module from './Module'

/**
 * Component for display module views
 *
 * @example
 * <InjectedViews
 *   views={[{
 *     module="testModule"
 *     view="moduleView"
 *     options={{}}
 *   }]}
 * />
 */
export default class InjectedViews extends Component {
  static propTypes = {
    views: PropTypes.arrayOf(PropTypes.shape({
      key: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      module: PropTypes.string.isRequired,
      view: PropTypes.string.isRequired,
      options: PropTypes.object, // views module options
    })),
    options: PropTypes.object, // component module options
  };

  static defaultProps = {
    views: [],
    options: {},
  };

  /**
   * Sorts views by priority
   *
   * @param {Array} views
   *
   * @returns {Array}
   */
  sortViews(views) {
    return views.sort((a, b) => (a.priority || 0) - (b.priority || 0))
  }

  /**
   * Render component
   *
   * @return {ReactNode}
   */
  render() {
    const {
      views,
      options,
    } = this.props

    if (Array.isArray(views) === false) {
      return false
    }

    return (
      <Fragment>
        {this.sortViews(views).map(item => {
          return (
            <Module
              key={`${item.module}__${item.view}_${item.key}`}
              name={item.module}
              view={item.view}
              options={{
                ...options,
                ...(item.options || {}),
              }}
            />
          )
        })}
      </Fragment>
    )
  }
}
