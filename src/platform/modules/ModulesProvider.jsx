import React, { Component } from 'react'
import PropTypes from 'prop-types'

import ModulesContext from './context'

/**
 * Modules provider
 */
class ModulesProvider extends Component {

  static propTypes = {
    loader: PropTypes.object.isRequired,
  }

  /**
   * Top Level Application
   *
   * @returns {ReactNode}
   */
  render() {
    const {
      loader,
      children,
    } = this.props

    return (
      <ModulesContext.Provider
        value={loader}
      >
        {children}
      </ModulesContext.Provider>
    )
  }
}

export default ModulesProvider
