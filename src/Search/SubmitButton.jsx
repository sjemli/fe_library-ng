import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { FormattedMessage } from 'react-intl'
import { connect } from 'react-redux'
import { Map } from 'immutable'

import Button, {
  BUTTON_OPTIONS,
} from '@leveris/library-button'
import { isFunction } from '@leveris/library-utils/common'

import messages from './messages'
import {
  LIB_SEARCH_ENABLE_SUBMIT_ON,
  LIB_SEARCH_FULLTEXT_INPUT_NAME,
  LIB_SEARCH_MINIMUM_FULLTEXT_CHARACTERS,
} from './constants'
import {
  setSubmitAvailability,
} from './actions'
import {
  REDUCER_NAME,
} from './reducer'

/**
 * Search component submit button
 */
export class SubmitButton extends Component {

  static propTypes = {
    formStatusProps: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    searching: PropTypes.bool,
    enableSubmitOn: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.func,
    ]),
    submitAvailable: PropTypes.bool,
    setSubmitAvailability: PropTypes.func.isRequired,
    searchName: PropTypes.string,
    showFilterButton: PropTypes.bool,
    formStatus: PropTypes.bool,
    fulltextMinCharacters: PropTypes.number,
    option: PropTypes.string,
  }

  static defaultProps = {
    formStatusProps: undefined,
    searching: false,
    enableSubmitOn: undefined,
    submitAvailable: false,
    searchName: undefined,
    showFilterButton: false,
    formStatus: false,
    fulltextMinCharacters: LIB_SEARCH_MINIMUM_FULLTEXT_CHARACTERS,
    option: BUTTON_OPTIONS.PRIMARY,
  }

  /**
   * Update submit availability in store
   *
   * @param {object} prevProps
   */
  componentDidUpdate(prevProps) {
    const {
      setSubmitAvailability,
      searching,
      enableSubmitOn,
      formStatusProps,
      searchName,
      fulltextMinCharacters,
    } = this.props

    const {
      searching: prevSearching,
      enableSubmitOn: prevEnableSubmitOn,
      formStatusProps: prevFormStatusProps,
    } = prevProps

    const isDisabled = this.isDisabled(
      searching,
      enableSubmitOn,
      formStatusProps,
      fulltextMinCharacters
    )
    const prevIsDisabled = this.isDisabled(
      prevSearching,
      prevEnableSubmitOn,
      prevFormStatusProps,
      fulltextMinCharacters
    )

    if (isDisabled !== prevIsDisabled) {
      setSubmitAvailability(searchName, !isDisabled)
    }
  }

  /**
   * Check button availability
   *
   * @param {boolean} searching
   * @param {string|function} enableSubmitOn
   * @param {object} formStatusProps
   * @param {number} fulltextMinCharacters
   * @returns {boolean}
   */
  isDisabled(searching, enableSubmitOn, formStatusProps, fulltextMinCharacters) {
    if (searching) {
      return true
    }

    if (isFunction(enableSubmitOn)) {
      return enableSubmitOn(formStatusProps)
    }

    if (enableSubmitOn === LIB_SEARCH_ENABLE_SUBMIT_ON.DIRTY) {
      return !formStatusProps.dirty
    }

    if (enableSubmitOn === LIB_SEARCH_ENABLE_SUBMIT_ON.MINIMUM_FULLTEXT_CHARACTERS) {
      const {
        values = {},
      } = formStatusProps

      return !(typeof values[LIB_SEARCH_FULLTEXT_INPUT_NAME] === 'string'
        && values[LIB_SEARCH_FULLTEXT_INPUT_NAME].length >= fulltextMinCharacters)
    }

    return false
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      formStatusProps = {},
      enableSubmitOn,
      searching,
      showFilterButton,
      className,
      fulltextMinCharacters,
      option,
    } = this.props

    const disabled = this.isDisabled(
      searching,
      enableSubmitOn,
      formStatusProps,
      fulltextMinCharacters
    )

    const buttonMessage = showFilterButton
      ? messages.filterButton
      : messages.searchButton

    const buttonMessageSubmitting = showFilterButton
      ? messages.filtering
      : messages.searching

    return (
      <Button
        type="submit"
        option={option}
        className={className}
        disabled={disabled}
        submittingText={<FormattedMessage {...buttonMessageSubmitting} />}
        formStatusProps={formStatusProps}
      >
        <FormattedMessage {...buttonMessage} />
      </Button>
    )
  }
}

export default connect((state, ownProps) => {
  const search = state.library[REDUCER_NAME]
  const {
    searchName,
  } = ownProps

  const instance = search.getIn(['instances', searchName], Map())

  return {
    searching: instance.get('searching', false),
    submitAvailable: instance.get('submitAvailable', false),
  }
}, {
  setSubmitAvailability,
})(SubmitButton)
