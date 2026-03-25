import { fromJS } from 'immutable'
import { Children } from 'react'

import { API_STATE_NAMES } from './reducer'
import { EMPTY_VALUE } from '@leveris/library-common/constants/general'

import {
  removeDuplicates,
  prefixString,
  isDefined,
} from './common'
import { isPlainObject } from './object'

/**
 * Control value is in range
 *
 * @param {number} min
 * @param {number} max
 * @param {number} value
 * @return {number}
 */
export const controlRangeValue = (min, max, value) => {
  const parseMin = parseFloat(min)
  const parseMax = parseFloat(max)
  const parseValue = parseFloat(value)

  if (parseValue <= parseMin) {
    return parseMin
  } else if (parseValue >= parseMax) {
    return parseMax
  } else {
    return parseValue
  }
}

/**
 * Compose a single className string from multiple strings
 * @example composeClassName('a', 'b', 'c', 'a') => 'a b c'
 * @perf ~15000ns call + 1ys per argument ( ~0.002ms per call )
 *
 * @param {...string} args - strings Style class name string
 * @return {string}
 */
export function composeClassName(...args) {
  const classes = []
  const len = args.length
  let i = 0

  while (len - i) {
    const cls = args[i++]
    if (cls && typeof cls === 'string') {
      cls.split(' ').forEach(item => (item !== '') && classes.push(item))
    }
  }
  return removeDuplicates(classes).join(' ')
}

/**
 * Create classes for modifiers for block name
 * @example composeClassName('blockName', modifiers) => 'blockName_modifier1 blockName_modifier2'
 * @param {string} element - BEM element
 * @param {string|Array<string>} modifiers
 * @return {string}
 */
export function composeModifiersClassName(element, modifiers) {
  if (Array.isArray(modifiers)) {
    return modifiers
      .filter(modifier => typeof modifier === 'string' && modifier !== '')
      .map(modifier => `${element}_${modifier}`)
      .join(' ')
  } else if (typeof modifiers === 'string') {
    return `${element}_${modifiers}`
  }

  return ''
}

/**
 * Checks if component has children of not
 * @example <div /> => false
 * @example <div>{}</div> => false
 * @example <div>A</div> => true
 * @example <div><span/></div> => true
 *
 * @param {ReactNode} _ - implicit props.children of component
 *
 * @return {boolean}
 */
export const hasChildren = _ =>
  typeof _ === 'string' || typeof _ === 'number' || (Children.count(_) > 0)

/**
 * Map code list to select options object
 *
 * @param {Array.<Object>|Immutable.List} data
 * @param {boolean} sorted
 * @return {Array.<{name: string, value: *}>}
 */
export const mapCodelistToOptions = (data, sorted = true) => {
  if (isPlainObject(data) || Array.isArray(data)) {
    data = fromJS(data)
  }

  let options = data.map(item => ({
    label: item.get('description', item.get('name', '')),
    value: item.get('code', ''),
  }))

  if (sorted) {
    options = options.sort((a, b) => a.label.localeCompare(b.label))
  }
  return options.toArray()
}

/**
 * Map codelist to radio group options
 *
 * @param {Immutable.List} data
 * @param {boolean} sorted
 * @return {Object}
 */
export const mapCodelistToRadioGroup = (data, sorted = false) =>
  mapCodelistToOptions(data, sorted)

/**
 * Map phone dial codes codelist to select with description as value
 * and name combined from code and description
 *
 * @param {Immutable.List} data
 * @param {boolean} sorted
 * @return {Object}
 */
export const mapPhoneCodelistToSelect = (data, sorted = true) => {
  var options = data.map(item => ({
    name: `${item.get('code', '')} (${item.get('description', '')})`,
    value: item.get('description', ''),
  }))
  if (sorted) {
    options = options.sort((a, b) => a.name.localeCompare(b.name))
  }
  return options.toArray()
}

/**
 * Should component load data
 * @example const props = {requesting: false, loaded, false, error: false}
 * shouldComponentLoadData(props) => true
 * @example const props = {testRequesting: true, testLoaded, false, testError: false}
 * shouldComponentLoadData(props, 'test') => false
 * @param {Object} props
 * @param {string} [prefix]
 * @return {boolean}
 */
export const shouldComponentLoadData = (props, prefix) => {
  const requesting = props[prefixString(API_STATE_NAMES.REQUESTING, prefix)] || false
  const loaded = props[prefixString(API_STATE_NAMES.LOADED, prefix)] || false
  const error = props[prefixString(API_STATE_NAMES.ERROR, prefix)] || false

  return requesting === false && loaded === false && error === false
}

/**
 * Show value or content when value evaluates to true
 * @param {*} value
 * @param {*} content
 * @returns {*}
 */
export const showOrEmpty = (value, content) => isDefined(value) && value !== ''
  ? isDefined(content)
    ? content
    : value
  : EMPTY_VALUE

