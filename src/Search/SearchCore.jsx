import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Iterable, List, Map } from 'immutable'
import ImmutablePropTypes from 'react-immutable-proptypes'
import { injectIntl } from 'react-intl'

import {
  triggerSubmit,
  setFormSubmitting,
  bulkUpdateFieldValues,
  setFormDirty,
  resetForm,
} from '@leveris/form'

import { injectRouter } from '@leveris/platform-router'

import { intlShape } from '@leveris/library-common/constants/propTypes'
import Input from '@leveris/library-input'
import LoadStatus from '@leveris/library-load-status'
import Form from '@leveris/library-form'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'
import { messageShape } from '@leveris/library-formatted-message'
import {
  composeClassName,
} from '@leveris/library-utils/components'
import {
  isFunction,
  isDefined,
  decorate,
} from '@leveris/library-utils/common'
import {
  removeAttributesWithEmptyValues,
} from '@leveris/library-utils/object'

import SearchNotFound from '@leveris/library-search-not-found'
import { NBSP } from '@leveris/library-common/constants/general'

import messages from './messages'
import {
  BLOCK_NAME,
  LIB_SEARCH_FULLTEXT_INPUT_NAME,
  FILTER_CLASS_NAME,
  LIB_SEARCH_SEARCH_TYPE,
  ITERATION_STEP,
} from './constants'
import {
  addSearchInstance,
  removeSearchInstance,
  saveInstanceFilters,
  clearSavedInstanceFilters,
  resetSearchInstance,
} from './actions'
import { paginateIds } from './utils'
import {
  REDUCER_NAME,
} from './reducer'
import SubmitButton from './SubmitButton'
import ResetButton from './ResetButton'
import SearchResults from './SearchResults'

const bem = createBem(BLOCK_NAME)

/**
 * Universal core for Search components
 * (used in Search comp with 2-step "search/batchGet"
 * MW API and ListSearch with 1-step "list" MW API)
 */
export class SearchCore extends Component {
  //eslint-disable-next-line
  static MODIFIERS = {
    NO_SPACING: 'no-spacing',
  }

  static propTypes = {
    ids: ImmutablePropTypes.list,
    searching: PropTypes.bool,
    error: PropTypes.bool,
    initial: PropTypes.bool,
    disableLazyLoad: PropTypes.bool,
    lazyLoading: PropTypes.bool,
    lazyLoadIteration: PropTypes.number,
    result: ImmutablePropTypes.list,
    searchName: PropTypes.string.isRequired,
    resultComponent: PropTypes.elementType,
    resultComponentProps: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    showResultsCount: PropTypes.bool,
    resultsCountMessage: messageShape,
    addSearchInstance: PropTypes.func.isRequired,
    removeSearchInstance: PropTypes.func.isRequired,
    doSearch: PropTypes.func.isRequired,
    getResult: PropTypes.func,
    onAfterReset: PropTypes.func,
    moduleApiCall: PropTypes.func,
    searchMethodName: PropTypes.string,
    searchMethodParams: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    searchEndpoint: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    searchEndpointParams: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    getMethodName: PropTypes.string,
    getMethodParams: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    getEndpoint: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    getEndpointParams: PropTypes.object, // eslint-disable-line react/forbid-prop-types
    fulltextPlaceholderMessage: messageShape,
    enableSubmitOn: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.func,
    ]),
    withFulltext: PropTypes.bool,
    filters: PropTypes.arrayOf(PropTypes.object), // eslint-disable-line react/forbid-prop-types
    prepareSubmitData: PropTypes.func,
    submitOnFiltersChange: PropTypes.bool,
    triggerSubmit: PropTypes.func.isRequired,
    submitAvailable: PropTypes.bool,
    setFormSubmitting: PropTypes.func.isRequired,
    type: PropTypes.string,
    initialSearchValues: PropTypes.any, // eslint-disable-line react/forbid-prop-types
    fulltextClassName: PropTypes.string,
    fulltextMinCharacters: PropTypes.number,
    fulltextLabel: PropTypes.string,
    submitButtonClassName: PropTypes.string,
    resetButtonClassName: PropTypes.string,
    currentLocation: PropTypes.string,
    previousLocation: PropTypes.string,
    formInstance: ImmutablePropTypes.map,
    saveInstanceFilters: PropTypes.func.isRequired,
    clearSavedInstanceFilters: PropTypes.func.isRequired,
    instanceFilters: ImmutablePropTypes.map,
    limitExceeded: PropTypes.bool,
    limitExceededLabel: PropTypes.node,
    limitExceededMessage: messageShape,
    intl: intlShape,
    tabsName: PropTypes.string,
    previousTab: PropTypes.string,
    pageStart: PropTypes.number,
    modifiers: PropTypes.arrayOf(PropTypes.string),
    bulkUpdateFieldValues: PropTypes.func.isRequired,
    setFormDirty: PropTypes.func,
    sort: PropTypes.arrayOf(PropTypes.shape({
      code: PropTypes.string.isRequired,
      direction: PropTypes.string,
    })),
    noAutofocus: PropTypes.bool,
    submitButtonOption: PropTypes.string,
    resetButtonOption: PropTypes.string,
    resetSearchInstance: PropTypes.func,
    resetForm: PropTypes.func,
    showRequirement: PropTypes.func,
  }

  static defaultProps = {
    ids: List(),
    searching: false,
    error: false,
    initial: false,
    lazyLoading: false,
    result: List(),
    resultComponent: undefined,
    resultComponentProps: undefined,
    resultsCountMessage: undefined,
    moduleApiCall: undefined,
    showResultsCount: false,
    withFulltext: false,
    type: LIB_SEARCH_SEARCH_TYPE.SEARCH,
    disableLazyLoad: false,
    lazyLoadIteration: ITERATION_STEP,
    enableSubmitOn: undefined,
    filters: undefined,
    pageStart: 0,
    prepareSubmitData: undefined,
    submitAvailable: false,
    submitOnFiltersChange: false,
    searchEndpoint: undefined,
    searchEndpointParams: {},
    searchMethodName: undefined,
    searchMethodParams: {},
    getEndpoint: undefined,
    getEndpointParams: {},
    getMethodName: undefined,
    getMethodParams: {},
    initialSearchValues: undefined,
    fulltextClassName: '',
    fulltextPlaceholderMessage: undefined,
    fulltextMinCharacters: undefined,
    fulltextLabel: '',
    submitButtonClassName: '',
    resetButtonClassName: '',
    previousLocation: '',
    currentLocation: '',
    formInstance: Map(),
    instanceFilters: Map(),
    limitExceeded: false,
    limitExceededLabel: undefined,
    limitExceededMessage: undefined,
    intl: {},
    modifiers: [],
    noAutofocus: false,
    tabsName: undefined,
    previousTab: undefined,
    setFormDirty: undefined,
    sort: undefined,
    onAfterReset: () => {},
    submitButtonOption: undefined,
    resetButtonOption: undefined,
    resetSearchInstance: undefined,
    resetForm: undefined,
    showRequirement: undefined,
    getResult: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.doInitialSearch = bindFunction(this.doInitialSearch, this)

    this.handleSearchSubmit = bindFunction(this.handleSearchSubmit, this)
    this.handleLoadMoreResults = bindFunction(this.handleLoadMoreResults, this)
    this.handleReset = bindFunction(this.handleReset, this)
  }

  /**
   * Register search instance
   */
  componentDidMount() {
    const {
      searchName,
      addSearchInstance,
      type,
      clearSavedInstanceFilters,
    } = this.props

    addSearchInstance(searchName)

    const reloadFilterValues = this.shouldReloadFilterValues()

    if (!reloadFilterValues) {
      clearSavedInstanceFilters(searchName)
    }

    if (type === LIB_SEARCH_SEARCH_TYPE.FILTER || reloadFilterValues) {
      this.doInitialSearch(reloadFilterValues)
    }

    this.updateFormValues(reloadFilterValues)
  }

  /**
   * Unregister search instance
   */
  componentWillUnmount() {
    const {
      searchName,
      removeSearchInstance,
    } = this.props

    removeSearchInstance(searchName)
  }

  /**
   * Submit query
   *
   * @param {Object} formValues
   * @param {string} formName
   */
  handleSearchSubmit(formValues, formName) {
    const {
      doSearch,
      disableLazyLoad,
      lazyLoadIteration,
      searchName,
      moduleApiCall,
      searchMethodName,
      searchEndpoint,
      getMethodName,
      getEndpoint,
      prepareSubmitData,
      setFormSubmitting,
      saveInstanceFilters,
      pageStart,
      searchMethodParams,
      searchEndpointParams,
      getMethodParams,
      getEndpointParams,
      sort,
    } = this.props

    saveInstanceFilters(searchName, formValues)
    setFormSubmitting(searchName)

    const values = removeAttributesWithEmptyValues(
      isFunction(prepareSubmitData)
        ? prepareSubmitData(formValues)
        : formValues
    )

    doSearch(
      searchName,
      moduleApiCall,
      searchMethodName,
      searchEndpoint,
      getMethodName,
      getEndpoint,
      values,
      formName,
      pageStart,
      lazyLoadIteration,
      disableLazyLoad,
      searchEndpoint ? searchEndpointParams : searchMethodParams,
      getEndpoint ? getEndpointParams : getMethodParams,
      sort,
    )
  }

  /**
   * Handle filter onChange event
   *
   * @param {function?} onChange
   * @param {SyntheticEvent} event
   */
  handleFilterOnChange(onChange, event) {
    const {
      submitOnFiltersChange,
      triggerSubmit,
      searchName,
      submitAvailable,
    } = this.props

    if (isFunction(onChange)) {
      onChange(event)
    }

    if (submitOnFiltersChange && submitAvailable) {
      // wait for the form store to update
      window.setTimeout(bindFunction(triggerSubmit, this, searchName), 0)
    }
  }

  /**
   * Select text in input after focus
   *
   * @param {SyntheticEvent} event
   */
  handleSelectInputTextOnFocus(event) {
    event.target.select()
  }

  /**
   * Handle load more results
   * @param {number} page
   */
  handleLoadMoreResults(page) {
    const {
      ids,
      searchName,
      moduleApiCall,
      getMethodName,
      getEndpoint,
      getMethodParams,
      getEndpointParams,
      getResult,
      disableLazyLoad,
    } = this.props

    if (disableLazyLoad === false && isFunction(getResult)) {
      const paginatedIds = paginateIds(ids.toArray(), page)
      if (Array.isArray(paginatedIds) && paginatedIds.length > 0) {
        getResult(
          searchName,
          moduleApiCall,
          getMethodName,
          getEndpoint,
          paginatedIds,
          searchName,
          getEndpoint ? getEndpointParams : getMethodParams
        )
      }
    }
  }

  /**
   * Handle reset click
   */
  handleReset() {
    const {
      resetSearchInstance,
      resetForm,
      searchName,
      onAfterReset,
      type,
    } = this.props

    resetSearchInstance(searchName)
    resetForm(searchName)

    if (type === LIB_SEARCH_SEARCH_TYPE.FILTER) {
      this.doInitialSearch(false)
    }

    this.updateFormValues(false)
    onAfterReset()
  }

  /**
   * @param {string} inputName
   * @param {Object} initialSearchValues
   * @param {*} initialValue
   * @return {*}
   */
  getInitalValue(
    inputName,
    initialSearchValues,
    initialValue
  ) {
    return isDefined(initialSearchValues[inputName])
      ? initialSearchValues[inputName]
      : initialValue
  }

  /**
   * Get instance filter value
   * @param {string} inputName
   * @param {*} initialValue
   * @returns {*}
   */
  getInstanceFilterValue(inputName, initialValue) {
    const {
      instanceFilters,
    } = this.props

    return instanceFilters.get(inputName, initialValue)
  }

  /**
   * Get instance filter values
   * @param {Object} initialValues
   * @returns {Object}
   */
  getInstanceFilterValues(initialValues = {}) {
    const {
      filters,
      withFulltext,
    } = this.props

    const initialValuesFulltext = withFulltext
      ? Map({
        [LIB_SEARCH_FULLTEXT_INPUT_NAME]: this.getInstanceFilterValue(
          LIB_SEARCH_FULLTEXT_INPUT_NAME,
          initialValues[LIB_SEARCH_FULLTEXT_INPUT_NAME]
        ),
      })
      : Map({})

    return (Array.isArray(filters)
      ? filters.reduce((acc, filter = {}) => {
        const {
          props: {
            inputName,
          } = {},
        } = filter

        if (inputName) {
          return acc.set(
            inputName,
            this.getInstanceFilterValue(
              inputName,
              initialValues[inputName]
            )
          )
        }

        return acc
      }, initialValuesFulltext)
      : initialValuesFulltext).toJS()
  }

  /**
   * Get initial search values
   * @returns {Object}
   */
  getInitialSearchValues() {
    const {
      filters,
      initialSearchValues = {},
      withFulltext,
    } = this.props

    const initialValuesFulltext = withFulltext
      ? {
        [LIB_SEARCH_FULLTEXT_INPUT_NAME]: this.getInitalValue(
          LIB_SEARCH_FULLTEXT_INPUT_NAME,
          initialSearchValues,
          ''
        ),
      }
      : {}

    return Array.isArray(filters)
      ? filters.reduce((acc, filter = {}) => {
        const {
          props: {
            inputName,
            initialValue: inputInitialValue,
          } = {},
        } = filter

        if (inputName) {
          return {
            ...acc,
            [inputName]: this.getInitalValue(
              inputName,
              initialSearchValues,
              inputInitialValue,
            ),
          }
        }

        return acc
      }, initialValuesFulltext)
      : initialValuesFulltext
  }

  /**
   * Update form values
   * @param {boolean} useInstanceFilters
   */
  updateFormValues(useInstanceFilters = true) {
    const {
      searchName,
      bulkUpdateFieldValues,
    } = this.props

    if (!useInstanceFilters) {
      return
    }

    const initialValues = this.getInstanceFilterValues()

    // this is to force refresh of already rendered filters with initial values
    // as those prior initial values could have changed (e.g. on reset)
    bulkUpdateFieldValues(searchName, Object.keys(initialValues).reduce((acc, key) => ({
      ...acc,
      [key]: initialValues[key],
    }), {}))
  }

  /**
   * Call search action with initial values
   * @param {bool} useInstanceFilters=[true]
   */
  doInitialSearch(useInstanceFilters = true) {
    const {
      searchName,
      moduleApiCall,
      searchMethodName,
      searchEndpoint,
      getMethodName,
      getEndpoint,
      doSearch,
      pageStart,
      lazyLoadIteration,
      disableLazyLoad,
      searchEndpointParams,
      searchMethodParams,
      getEndpointParams,
      getMethodParams,
      sort,
      prepareSubmitData,
      saveInstanceFilters,
    } = this.props

    const initialValues = this.getInitialSearchValues()
    const instanceValues = useInstanceFilters
      ? this.getInstanceFilterValues(initialValues)
      : initialValues

    if (!useInstanceFilters) {
      saveInstanceFilters(searchName, initialValues)
    }

    setFormSubmitting(searchName)

    const values = isFunction(prepareSubmitData)
      ? prepareSubmitData(instanceValues)
      : instanceValues

    doSearch(
      searchName,
      moduleApiCall,
      searchMethodName,
      searchEndpoint,
      getMethodName,
      getEndpoint,
      values,
      searchName,
      pageStart,
      lazyLoadIteration,
      disableLazyLoad,
      searchEndpoint ? searchEndpointParams : searchMethodParams,
      getEndpoint ? getEndpointParams : getMethodParams,
      sort
    )
  }

  /**
   * Checks previous and current location and decides wheter returning from detail url or not
   *
   * eg. previous:  ".../payments/orders/order-detail", current: ".../payments/orders" => true
   *     previous:  ".../payments", current: ".../payments/orders" => false
   *
   * @returns {boolean}
   */
  isReturningBack() {
    const {
      previousLocation,
      currentLocation,
    } = this.props

    return previousLocation.indexOf(currentLocation) === 0
  }

  /**
   * Decide wheter the filter (search) should be reloaded
   * Reload saved filter in case of going back from detail to original page or when returning
   * from other tab
   *
   * @returns {boolean}
   */
  shouldReloadFilterValues() {
    const {
      instanceFilters,
      previousTab,
    } = this.props

    return Iterable.isIterable(instanceFilters)
      && instanceFilters.size > 0
      && (
        this.isReturningBack()
        || (isDefined(previousTab) && previousTab !== '')
      )
  }

  /**
   * Render custom input fields
   *
   * @param {Object} filterInitialValues
   * @returns {Array|bool}
   */
  renderFilters(filterInitialValues) {
    const {
      filters,
      withFulltext,
      noAutofocus,
    } = this.props

    if (!Array.isArray(filters)) {
      return false
    }

    return filters.map((filter = {}, i) => {
      const {
        inputComponent: InputComponent,
        props = {},
      } = filter

      const isAutofocused = withFulltext === false && i === 0 && noAutofocus === false

      const filterClasses = composeClassName(
        props.groupClassName,
        bem(FILTER_CLASS_NAME),
        // if there is no label add some space insted of it
        !props.label && bem(FILTER_CLASS_NAME, 'no-label')
      )

      if (filterInitialValues) {
        const initValue = filterInitialValues[props.inputName]

        if (isDefined(initValue)) {
          return (
            <InputComponent
              {...props}
              initialValue={initValue}
              onChange={bindFunction(this.handleFilterOnChange, this, props.onChange)}
              groupClassName={filterClasses}
              key={props.inputName}
              autoFocus={isAutofocused}
            />
          )
        }
      }

      return (
        <InputComponent
          {...props}
          onChange={bindFunction(this.handleFilterOnChange, this, props.onChange)}
          groupClassName={filterClasses}
          key={props.inputName}
          autoFocus={isAutofocused}
        />
      )
    })
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      intl: {
        formatMessage,
      },
      searching,
      initial,
      searchName,
      result,
      resultComponent,
      resultComponentProps,
      fulltextPlaceholderMessage,
      fulltextClassName,
      fulltextMinCharacters,
      enableSubmitOn,
      withFulltext,
      fulltextLabel,
      filters,
      type,
      submitOnFiltersChange,
      error,
      triggerSubmit,
      submitButtonClassName,
      resetButtonClassName,
      limitExceeded,
      limitExceededLabel,
      limitExceededMessage,
      lazyLoading,
      modifiers,
      resultsCountMessage,
      showResultsCount,
      ids,
      showRequirement,
      submitButtonOption,
      resetButtonOption,
    } = this.props

    const showResult = !searching && !!result.size
    const showNoResults = !searching && !initial && !result.size && !error

    const fulltextPlaceholderValue = fulltextPlaceholderMessage
      ? formatMessage(fulltextPlaceholderMessage)
      : formatMessage(messages.searchInputPlaceholder)

    const classes = bem(null, modifiers)

    const fulltextClasses = composeClassName(
      bem('input', 'fulltext'),
      fulltextClassName,
      !fulltextLabel && bem('input_fulltext', 'no-label'),
    )

    const submitButtonClasses = composeClassName(
      bem('button', 'submit'),
      submitButtonClassName,
    )

    const resetButtonClasses = composeClassName(
      bem('button', 'reset'),
      resetButtonClassName,
    )

    const isTypeSearch = type === LIB_SEARCH_SEARCH_TYPE.SEARCH
    const isTypeFilter = type === LIB_SEARCH_SEARCH_TYPE.FILTER
    const hasFilters = filters && filters.length > 0

    const showFilterButton = isTypeFilter && hasFilters && !submitOnFiltersChange

    const onRefresh = isTypeSearch || hasFilters
      ? bindFunction(triggerSubmit, this, searchName)
      : this.doInitialSearch

    const initialValues = this.getInitialSearchValues()
    const fulltextInitialValue = withFulltext
      ? initialValues[LIB_SEARCH_FULLTEXT_INPUT_NAME] || ''
      : undefined

    const filterInitialValues = hasFilters
      ? initialValues
      : undefined

    const showResultsCountElement = showResultsCount && Iterable.isIterable(ids)
    const resultsCount = showResultsCountElement ? ids.size : undefined

    const fulltextAriaLabel = (fulltextLabel && fulltextLabel !== NBSP)
      ? fulltextLabel
      : fulltextPlaceholderValue

    return (
      <div className={classes}>
        <Form
          formName={searchName}
          onSubmit={this.handleSearchSubmit}
          className={bem('form_search')}
          formOptions={{
            showRequirement,
          }}
        >

          {withFulltext &&
            <Input
              inputName={LIB_SEARCH_FULLTEXT_INPUT_NAME}
              label={fulltextLabel}
              groupClassName={fulltextClasses}
              placeholder={fulltextPlaceholderValue}
              modifiers={Input.WIDTH_MODIFIER.XL}
              initialValue={fulltextInitialValue}
              onFocus={this.handleSelectInputTextOnFocus}
              aria-label={fulltextAriaLabel}
              autoFocus
            />
          }

          {hasFilters && this.renderFilters(filterInitialValues)}

          {(isTypeSearch || showFilterButton) &&
            <div
              className={`${BLOCK_NAME}__container_buttons`}
            >
              <SubmitButton
                formStatus
                enableSubmitOn={enableSubmitOn}
                option={submitButtonOption}
                searchName={searchName}
                showFilterButton={showFilterButton}
                className={submitButtonClasses}
                fulltextMinCharacters={fulltextMinCharacters}
              />

              <ResetButton
                formStatus
                option={resetButtonOption}
                disabled={searching}
                className={resetButtonClasses}
                onClick={this.handleReset}
              />
            </div>
          }

        </Form>

        {showResult &&
          <SearchResults
            result={result}
            resultComponent={resultComponent}
            resultComponentProps={resultComponentProps}
            limitExceeded={limitExceeded}
            limitExceededLabel={limitExceededLabel}
            limitExceededMessage={limitExceededMessage}
            lazyLoading={lazyLoading}
            onLoadMoreResults={this.handleLoadMoreResults}
            showResultsCount={showResultsCountElement}
            resultsCountMessage={resultsCountMessage}
            resultsCount={resultsCount}
          />
        }

        {showNoResults &&
          <SearchNotFound />
        }

        <LoadStatus
          onRefresh={onRefresh}
          searchStatus
          loading={searching}
          error={error}
        />

      </div>
    )
  }
}

/**
 * Map State to Props
 *
 * @param {Object} state
 * @param {Object} ownProps
 * @return {Object}
 */
const mapStateToProps = (state, ownProps) => {
  const tabsState = state.library['tabs']
  const search = state.library[REDUCER_NAME]
  const formStore = state.library.form
  const {
    searchName,
  } = ownProps

  const instance = search.getIn([ 'instances', searchName ], Map())
  const formInstance = formStore.getIn([ 'forms', searchName ], null)

  return {
    previousTab: tabsState && tabsState.getIn([ ownProps.tabsName, 'previous' ], Map()).get('id'),
    searching: instance.get('searching', false),
    searched: instance.get('searched', false),
    error: instance.get('error', false),
    initial: instance.get('initial', true),
    lazyLoading: instance.get('lazyLoading', true),
    ids: instance.get('ids', List()),
    result: instance.get('result', List()),
    submitAvailable: instance.get('submitAvailable', false),
    limitExceeded: instance.get('limitExceeded', false),
    instanceFilters: search.getIn([ 'instancesFilters', searchName, 'filterValues' ]),
    formInstance,
  }
}

const mapDispatchToProps = {
  addSearchInstance,
  removeSearchInstance,
  resetSearchInstance,
  triggerSubmit,
  saveInstanceFilters,
  clearSavedInstanceFilters,
  setFormSubmitting,
  bulkUpdateFieldValues,
  setFormDirty,
  resetForm,
}

const decoratedComponent = decorate(
  connect(mapStateToProps, mapDispatchToProps),
  injectRouter,
  injectIntl
)(SearchCore)

decoratedComponent.WITH_TOP_LABELS_MODIFIER = 'with-top-labels'
decoratedComponent.MODIFIERS = SearchCore.MODIFIERS

export default decoratedComponent
