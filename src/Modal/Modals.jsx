import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

import { MODAL_ELEMENT_ID } from './constants'
import { modalsSelector } from './selectors'

/**
 * Element acting as a container for modal windows
 */
export class Modals extends Component {

  static propTypes = {
    modal: PropTypes.node,
  }

  static defaultProps = {
    modal: '',
  }

  /**
   * Render component
   * @return {ReactElement}
   */
  render() {
    // @LEGACY - remove the content of the div
    return (
      <div id={MODAL_ELEMENT_ID}>
        {this.props.modal}
      </div>
    )
  }

}

// @LEGACY - remove the connect, not needed
export default connect(modalsSelector)(Modals)
