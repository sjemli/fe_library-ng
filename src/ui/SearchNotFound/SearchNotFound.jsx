import React, { Component } from 'react'
import PropTypes from 'prop-types'

import FormattedMessage from '@leveris/library-formatted-message'
import messages from './messages'

/**
 * Not Found component
 */
export class SearchNotFound extends Component {
  static propTypes = {
    text: PropTypes.node,
  }

  static defaultProps = {
    text: undefined,
  }

  /**
   * renders not found component
   * @returns {ReactElement}
   */
  render() {
    return (
      <div className="search-not-found">
        <div className="search-not-found__icon" />
        <div className="search-not-found__text">
          {this.props.text || <FormattedMessage {...messages.noResultsFound} />}
        </div>
      </div>
    )
  }
}

export default SearchNotFound
