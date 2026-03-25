import React, { useCallback } from 'react'
import { connect } from 'react-redux'
import { getCheckRights } from './utils'
import { rightsSelector } from './selectors'

/**
 * Creates a wrapper for rights component
 *
 * @param {ReactNode} WrappedComponent - component to be wrapped
 * @param {string?} requiredComponentRight - required right for whole component
 * to be shown
 *
 * @returns {ReactNode}
 */
const createWrappedComponent = (WrappedComponent, requiredComponentRight = null) => {

  /**
   * Wrapping class for rights
   * @param {Object} props
   * @return {ReactElement}
   */
  const RequiredRights = props => {
    const {
      rights,
    } = props

    const hasRights = useCallback(rights
      ? getCheckRights(rights)
      : () => false
    , [rights])

    const Component = (
      <WrappedComponent
        {...props}
        hasRights={hasRights}
      />
    )

    return (requiredComponentRight
      ? hasRights(...requiredComponentRight) && Component
      : Component
    )
  }

  return connect(rightsSelector)(RequiredRights)
}

/**
 * Inject rights into a component
 *
 * @param {ReactNode} WrappedComponent - component to be wrapped with rights
 * @returns {ReactNode}
 */
export const injectRights = WrappedComponent => createWrappedComponent(WrappedComponent)

/**
 * Shows component only when user has rights to see the component
 *
 * @param {string} right - required right to see the component
 * @param {function} WrappedComponent - wrapped react component
 *
 * @returns {function}
 */
export const componentRights = (right, WrappedComponent) => {
  if (WrappedComponent) {
    return createWrappedComponent(WrappedComponent, right)
  }
  return WrappedComp => createWrappedComponent(WrappedComp, right)
}
