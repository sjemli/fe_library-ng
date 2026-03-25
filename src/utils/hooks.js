/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useCallback, useMemo } from 'react'
import {
  useDispatch,
  useSelector as useSelectorRedux,
  shallowEqual,
} from 'react-redux'

import { isFunction } from './common'

/**
 * Default selector
 * @return {undefined}
 */
const defaultSelector = () => undefined

/**
 * Generate action structure array
 * @param {function} actionCreator
 * @param  {...any} [actionCreatorArgs]
 * @return {Array}
 */
export const generateActionStructure = (actionCreator, ...actionCreatorArgs) =>
  [ actionCreator, ...actionCreatorArgs ]

/**
 * Is action structure array correct
 * @param {Array} actionStructure
 * @return {boolean}
 */
export const isActionStructure = actionStructure =>
  Array.isArray(actionStructure) && isFunction(actionStructure[0])

/**
 * Hook for create dispatch action from generate action structure
 * For actionStructure param use generateActionStructure
 * @param {Array} actionStructure Action structure array
 * @return {function}
 */
export const useCallbackDispatchAction = actionStructure => {
  const dispatch = useDispatch()
  return useCallback(() => {
    if (isActionStructure(actionStructure)) {
      const [ actionFn, ...args ] = actionStructure
      return dispatch(actionFn(...args))
    }
  }, [ dispatch, ...actionStructure ])
}

/**
 * Hook for load data from API and return them by given selector
 *
 * @param {Array} loadActionStructure Acction structure for fetch data [ function, ...args ]
 * @param {Array} [resetActionStructure] Acction structure for fetch data [ function, ...args ]
 * @param {function} [selector] redux selector for data
 * @param {function} [equalityFn] default use react-redux shallowEqual function
 * @example
 * const [ selectorData, actions ] = useFetchData([ getDataAction, id ], [ resetAction ], selectors)
 * @return {Array} Return array of selector data and action {
 *  loadAction: function,
 *  resetAction: function|undefined
 * }
 */
export const useFetchData = (
  loadActionStructure,
  resetActionStructure = [],
  selector = defaultSelector,
  equalityFn = shallowEqual,
)  => {
  const loadAction = useCallbackDispatchAction(loadActionStructure)
  const resetAction = useCallbackDispatchAction(resetActionStructure)
  const props = useSelector(selector, equalityFn)
  const dependsOn = [
    loadAction,
    resetAction,
    ...loadActionStructure,
    ...resetActionStructure,
  ]

  // componentDidMount
  useEffect(() => {
    // fetch values from API
    loadAction()

    // reset data on unmount
    if (isActionStructure(resetActionStructure)) {
      return () => resetAction()
    }
  }, dependsOn)

  return useMemo(() => [
    props,
    {
      loadAction,
      resetAction: isActionStructure(resetActionStructure) ? resetAction : undefined,
    },
  ], [ props, loadAction, resetActionStructure, resetAction ])
}

/**
 * Hook wrapper around redux useSelector with default (shallowEqual) equality function
 *
 * @see https://react-redux.js.org/api/hooks#useselector
 * @param {function} selector
 * @param {function} [equalityFn=shallowEqual] default use react-redux shallowEqual function
 * @return {function}
 */
export const useSelector = (selector, equalityFn = shallowEqual) =>
  useSelectorRedux(selector, equalityFn)
