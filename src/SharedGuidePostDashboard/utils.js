import React from 'react'
import { Map, List } from 'immutable'
import FormattedMessage from '@leveris/library-formatted-message'

import { isIntlMessage } from '@leveris/library-utils/common'

/**
 * Parse shared guidpost to guidepost list
 * @param {Array.<Object>} sharedArray shared data with guidepost object
 * @param {string} rootPathName LintTo root
 * @param {function} hasRights Inject rights hasRights function
 * @return {Immutable.List}
 */
export const parseGuidePostList = (sharedArray, rootPathName, hasRights) => {
  return sharedArray.reduce((reducer, item) => {
    if (Object.prototype.hasOwnProperty.call(item, 'title')) {
      const {
        name,
        title,
        description,
        rights,
        ...props
      } = item

      // If rights not be set will be true
      let canAdd = true

      // Chack if all rights are true
      if (Array.isArray(rights)) {
        canAdd = rights.some(right => {
          return hasRights.apply(this, right)
        })
      }

      if (canAdd) {
        return reducer.push(Map({
          id: name,
          title: isIntlMessage(title) && <FormattedMessage {...title} />,
          content: isIntlMessage(description) && <FormattedMessage {...description} />,
          linkTo: `${rootPathName}.${name}`,
          ...props,
        }))
      }
    }

    return reducer
  }, List())
}
