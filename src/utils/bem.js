import { composeModifiersClassName } from './components'

/**
 * Create BEM comliant classes
 * @param {string} blockName
 * @param {string} element
 * @param {Array.<string>} modifiers
 * @returns {string}
 */
export const bem = (blockName, element, modifiers) => {
  const elClass = element
    ? `${blockName}__${element}`
    : blockName

  if ((Array.isArray(modifiers) && modifiers.length) || modifiers) {
    return `${elClass} ${composeModifiersClassName(elClass, modifiers)}`
  }

  return elClass
}

/**
 * Crates bem helper function for block
 * @param {string} blockName
 * @returns {function}
 */
export const createBem = blockName => (...args) => bem(blockName, ...args)
