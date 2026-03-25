import React from 'react'
import { Iterable } from 'immutable'

import { isEmptyString, isNil } from './common'

/**
 * Returns object in structure by keys hierarchy
 *
 * @param {Object} obj
 * @param {Array<string>} keys
 * @param {boolean} [create=false]
 * @returns {*}
 */
export const getObjectKey = (obj, keys, create = false) => {

  if (!keys || !obj) {
    if (create) {
      return {}
    } else {
      return null
    }
  }

  let node = obj

  while (keys.length) {
    const currentPart = keys.shift()

    if (!node[currentPart]) {
      if (create) {
        node[currentPart] = {}
      } else {
        return null
      }
    }

    node = node[currentPart]
  }

  return node
}

/**
 * Object.values polyfill
 * @param {Object} [obj]
 * @return {Array}
 */
export const objectValues = (obj = {}) => {
  if (typeof Object.values === 'function') {
    return Object.values(obj)
  }

  return Object.keys(obj).map(key => obj[key])
}

/**
 * Returns value located at path in obj structure
 * @param {Object} obj
 * @param {string} [path]
 * @returns {*}
 */
export const getObjectKeyByPath = (obj, path = '') => {
  const keyParts = path.split('.')

  return getObjectKey(obj, keyParts)
}

/**
 * Sets value for given path in object's structure
 * @param {Object} obj
 * @param {string} path
 * @param {*} value
 * @returns {object}
 */
export const setObjectAtKeyPath = (obj, path = '', value) => {
  const keyParts = path.split('.')
  const lastKey = keyParts.pop()

  const rootNode = {}
  let node = rootNode

  while (keyParts.length) {
    const currentPart = keyParts.shift()

    node[currentPart] = {}
    node = node[currentPart]
  }

  node[lastKey] = value

  return deepMerge(obj, rootNode)
}

/**
 * Check if the argument is an object,
 * but not null, array, React.Element, or Immutable.Iterable
 *
 * @param {Object} obj
 * @returns {boolean}
 */
export const isPlainObject = obj => {
  return obj !== null
    && typeof obj === 'object'
    && !Array.isArray(obj)
    && !React.isValidElement(obj)
    && !Iterable.isIterable(obj)
}

/**
 * Is object empty
 * @param {Object} obj
 * @return {Boolean}
 */
export const isEmpty = obj => Object.keys(obj).length === 0

/**
 * Merges second argument object into first one
 * Completely overides old value if new value is not a plain object
 *
 * @param {Object} obj
 * @param {Object} updates
 * @returns {Object}
 */
export const deepMerge = (obj, updates) => {
  if (!isPlainObject(obj) || !isPlainObject(updates)) {
    return obj
  }

  const copy = deepClone(obj)

  for (const prop in updates) {
    if (Object.prototype.hasOwnProperty.call(updates, prop)) {
      const propValue = updates[prop]

      if (!Object.prototype.hasOwnProperty.call(copy, prop)
          || !isPlainObject(propValue)
      ) {
        copy[prop] = propValue
      } else {
        copy[prop] = deepMerge(copy[prop], updates[prop])
      }
    }
  }

  return copy
}

/**
 * Deep clones an object
 * Immutable.Iterables and React.Elements are copied as-is, without deep cloning
 *
 * @param {Object} obj
 * @returns {Object}
 */
export const deepClone = obj => {
  if (React.isValidElement(obj)
      || Iterable.isIterable(obj)) {
    return obj
  }

  const copy = {}

  for (const prop in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, prop)) {
      const propValue = obj[prop]

      if (typeof propValue === 'object'
          && !React.isValidElement(propValue)
          && !Iterable.isIterable(propValue)) {
        copy[prop] = deepClone(propValue)
      } else {
        copy[prop] = propValue
      }
    }
  }

  return copy
}

/**
 * Remove attributes with empty values
 *
 * @param {Object} data
 * @returns {Object}
 */
export const removeAttributesWithEmptyValues = data => Object.keys(data).reduce((acc, key) => {
  const value = data[key]

  if (!isNil(value)
    && (
      (typeof value === 'string' && !isEmptyString(value))
      || (typeof value === 'object' && !isEmpty(value))
      || typeof value === 'boolean'
      || typeof value === 'number'
    )
  ) {
    return {
      ...acc,
      [key]: value,
    }
  }

  return acc
}, {})

/**
 * Exclude props from passed object
 *
 * @param {Object} obj
 * @param {string} props
 *
 * @return {Object}
 */
export const excludeProps = (obj = {}, ...props) => {
  if (!isPlainObject(obj) || props.length === 0) {
    return obj
  }

  const { [props[0]]: _, ...rest } = obj // eslint-disable-line no-unused-vars
  return excludeProps(rest, ...props.slice(1))
}

/**
 * Compare list of props in two objects, if same, returns true
 * @param {Array.<String>} propsList
 * @param {Object} props1
 * @param {Object} props2
 * @returns {boolean}
 */
export const shallowCompare = (propsList, props1, props2) => {
  return !propsList.find(key => props1[key] !== props2[key])
}

/**
 * Shallow object equal
 * compare two object and check their props and values
 *
 * @param {Object} object1
 * @param {Object} object2
 * @return {boolean}
 */
export const shallowEqual = (object1, object2) => {
  const keys1 = Object.keys(object1)
  const keys2 = Object.keys(object2)

  if (keys1.length !== keys2.length) {
    return false
  }

  for (const key of keys1) {
    if (object1[key] !== object2[key]) {
      return false
    }
  }

  return true
}
