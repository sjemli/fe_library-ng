import { connect } from 'react-redux'

import { decorate } from '@leveris/library-utils/common'

import SearchCore from '../SearchCore'

import { doSearch, getResult } from './actions'

const mapDispatchToProps = {
  doSearch,
  getResult,
}

const ConnectedSearch = decorate(
  connect(undefined, mapDispatchToProps)
)(SearchCore)

ConnectedSearch.MODIFIERS = SearchCore.MODIFIERS

export default ConnectedSearch
