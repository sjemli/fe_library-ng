import { List } from 'immutable'

/**
 * Checks whether one of rights presents
 *
 * @param {Immutable.Map} allRights
 * @param {Array} rights
 *
 * @returns boolean
 */
export const hasOneOfRights = (allRights, rights) =>
  rights.some(right => allRights.get(right[0], List()).includes(right[1]))
