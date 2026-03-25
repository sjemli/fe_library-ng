import Search from './Search/Search'
import ListSearch from './ListSearch/ListSearch'
import './Search.scss'
import {
  REDUCER_NAME,
  searchReducer,
} from './reducer'
import {
  LIB_SEARCH_ENABLE_SUBMIT_ON as ENABLE_SUBMIT_ON,
  LIB_SEARCH_FULLTEXT_INPUT_NAME as FULLTEXT_INPUT_NAME,
  LIB_SEARCH_MINIMUM_FULLTEXT_CHARACTERS as MINIMUM_FULLTEXT_CHARACTERS,
  LIB_SEARCH_SEARCH_TYPE as SEARCH_TYPE,
} from './constants'
import { updateResult, adjustResult } from './Search/actions'
import { resetSearchInstance } from './actions'

export {
  Search,
  ListSearch,
  REDUCER_NAME,
  searchReducer,
  resetSearchInstance,
  updateResult,
  adjustResult,
  ENABLE_SUBMIT_ON,
  FULLTEXT_INPUT_NAME,
  MINIMUM_FULLTEXT_CHARACTERS,
  SEARCH_TYPE,
}

export default Search
