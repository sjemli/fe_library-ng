import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { injectIntl } from 'react-intl'
import { fromJS, List } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'

import {
  Alert,
  ALERT_TYPES,
} from '@leveris/library-alert'
import FormattedMessage, { messageShape } from '@leveris/library-formatted-message'
import InfiniteScroll from '@leveris/library-infinite-scroll'
import { isFunction, isDefined } from '@leveris/library-utils/common'

import LoadStatus from '@leveris/library-load-status'
import Pill from '@leveris/library-ui-pill'

import { BLOCK_NAME } from './constants'
import messages from './messages'

/**
 * Search results
 */
export class SearchResults extends Component {

  static propTypes = {
    resultComponent: PropTypes.elementType,
    resultComponentProps: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    result: ImmutablePropTypes.list,
    limitExceeded: PropTypes.bool,
    limitExceededLabel: PropTypes.node,
    limitExceededMessage: messageShape,
    lazyLoading: PropTypes.bool,
    onLoadMoreResults: PropTypes.func,
    showResultsCount: PropTypes.bool,
    resultsCountMessage: messageShape,
    resultsCount: PropTypes.number,
  }

  static defaultProps = {
    resultComponent: undefined,
    resultComponentProps: {},
    showResultsCount: false,
    limitExceeded: false,
    limitExceededLabel: undefined,
    limitExceededMessage: messages.defaultLimitExceededMessage,
    onLoadMoreResults: undefined,
    resultsCount: undefined,
    resultsCountMessage: undefined,
    lazyLoading: false,
    result: List(),
  }

  /**
   * Should component update
   * @param {Object} nextProps
   * @return {boolean}
   */
  shouldComponentUpdate(nextProps) {
    return Object.keys(nextProps).some(key => {
      const prop = this.props[key]
      const nextProp = nextProps[key]

      switch (key) {
        case 'limitExceededMessage':
        case 'resultComponentProps':
          return isDefined(nextProp) && fromJS(prop).equals(fromJS(nextProp)) === false
        case 'result':
          return prop.equals(nextProp) === false
        case 'lazyLoading':
        case 'limitExceeded':
          return prop !== nextProp
        case 'resultComponent':
        case 'onLoadMoreResults':
          return isFunction(prop) !== isFunction(nextProp)
        default:
          return true
      }
    })
  }

  /**
   * Render component
   *
   * @return {ReactElement}
   */
  render() {
    const {
      intl: { formatMessage },
      resultComponent: ResultComponent,
      resultComponentProps,
      result,
      limitExceeded,
      limitExceededLabel,
      limitExceededMessage,
      lazyLoading,
      onLoadMoreResults,
      resultsCountMessage,
      showResultsCount,
      resultsCount,
    } = this.props

    const resultsMessage = resultsCountMessage || messages.recordsFound
    const alertMessage = limitExceededLabel
      || (limitExceededMessage && formatMessage(limitExceededMessage))

    return (
      <div className={`${BLOCK_NAME}__container_result`}>
        {limitExceeded &&
          <Alert
            className={`${BLOCK_NAME}__result-alert_top`}
            type={ALERT_TYPES.WARNING}
            text={alertMessage}
          />
        }
        {showResultsCount &&
          <div className={`${BLOCK_NAME}__result-records-count`}>
            <Pill
              modifiers={[
                Pill.SIZE_MODIFIER.M,
              ]}
              className={`${BLOCK_NAME}__count`}
            >
              {/* add '+' symbol to number if limit exceeded and we don't know real count */}
              {limitExceeded
                ? <FormattedMessage
                  {...messages.limitExceededCount}
                  values={{
                    count: resultsCount,
                  }}
                />
                : resultsCount
              }
            </Pill>
            <FormattedMessage {...resultsMessage}
              values={{
                count: resultsCount,
              }}
            />
          </div>
        }
        <InfiniteScroll
          onLoadMore={onLoadMoreResults}
          hasMore={lazyLoading}
          threshold={500}
          loader={(
            <LoadStatus
              searchStatus
              loading={lazyLoading}
            />
          )}
        >
          <ResultComponent
            className={`${BLOCK_NAME}__result`}
            result={result}
            {...resultComponentProps}
          />
        </InfiniteScroll>

        {limitExceeded && lazyLoading === false &&
          <Alert
            className={`${BLOCK_NAME}__result-alert_bottom`}
            type={ALERT_TYPES.WARNING}
            text={alertMessage}
          />
        }
      </div>
    )
  }
}

export default injectIntl(SearchResults)
