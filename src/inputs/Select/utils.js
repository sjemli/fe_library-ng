import { List, Map, Iterable } from 'immutable'

/**
 * Map array options to list options
 * @param {Array} options
 * @return {Immutable.List}
 */
export const mapOptionsToList = options => List(options)
  .map(option => {
    const mapOption = Map(option)

    if (mapOption.has('optGroup')) {
      return mapOption.update('optGroup', options => List(options).map(option => Map(option)))
    }

    return mapOption
  })

/**
 * Find all active option and return their values
 * @param {Array.<Object>} options
 * @param {Array} [selected]
 * @return {Array}
 */
export const findAllActiveValues = (options, selected = []) => {
  const updatedOptions = Iterable.isIterable(options)
    ? options.toJS()
    : options

  updatedOptions.forEach(option => {
    const {
      value,
      optGroup,
      disabled = false,
    } = option

    if (disabled === false) {
      if (Array.isArray(optGroup)) {
        selected = findAllActiveValues(optGroup, [ ...selected ])
        return
      }

      selected.push(value)
    }
  })

  return selected
}

/**
 * Convert something to array
 * @param {*} _
 * @return {Array}
 */
export const convertToArray = _ => {
  let output = _

  if (Array.isArray(output) === false) {
    output = [ output ]
  }

  return output
}

/**
 * Fulltext filter select options
 * @param {string} value
 * @param {string} filterText
 * @return {Array}
 */
export const fullTextFilter = (value, filterText) => {
  const testExp = new RegExp(`${value}`, 'gi')
  return testExp.test(String(filterText))
}

/**
 * Fulltext filter select options
 * @param {string} value
 * @param {string} filterText
 * @return {Array}
 */
export const textFilter = (value, filterText) => {
  const testExp = new RegExp(`^${value}`, 'gi')
  return testExp.test(String(filterText))
}
