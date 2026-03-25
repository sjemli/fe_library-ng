import { defineMessages } from 'react-intl'

export default defineMessages({
  searchButton: {
    id: 'library.search.searchButton',
    description: 'Buttons - search',
    defaultMessage: 'Search',
  },
  searching: {
    id: 'library.search.searching',
    description: 'Buttons - search while submitting',
    defaultMessage: 'Searching...',
  },
  filterButton: {
    id: 'library.search.filterButton',
    description: 'Buttons - filter',
    defaultMessage: 'Filter',
  },
  filtering: {
    id: 'library.search.filtering',
    description: 'Buttons - filter while submitting',
    defaultMessage: 'Filtering...',
  },
  reset: {
    id: 'library.search.reset',
    description: 'Buttons - reset',
    defaultMessage: 'Reset',
  },
  searchInputPlaceholder: {
    id: 'library.search.searchInputPlaceholder',
    description: 'Search input placeholder text',
    defaultMessage: 'Enter min. 3 chars',
  },
  noResults: {
    id: 'library.search.noResults',
    description: 'No results message',
    defaultMessage: 'No results found',
  },
  cannotLoadResults: {
    id: 'library.search.cannotLoadResults',
    description: 'Error loading message',
    defaultMessage: 'Cannot load search results',
  },
  tryAgain: {
    id: 'library.search.tryAgain',
    description: 'Button - try again',
    defaultMessage: 'Try again',
  },
  defaultLimitExceededMessage: {
    id: 'library.search.defaultLimitExceededMessage',
    description: 'Limit exceeded alert',
    defaultMessage: 'Too many records found. Please narrow your search.',
  },
  recordsFound: {
    id: 'library.search.recordsFound',
    description: 'Records found label',
    defaultMessage: `{count, plural,
      one {record}
      other {records}
    } found`,
  },
  limitExceededCount: {
    id: 'library.search.limitExceededCount',
    description: 'Show results count and plus symbol',
    defaultMessage: '{count}+',
  },
})
