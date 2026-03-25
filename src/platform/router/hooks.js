import { Map } from 'immutable'
import { useSelector } from '@leveris/library-utils/hooks'

import {
  linkTo,
} from './utils'

/**
 * Hook to get linkTo function
 * @return {function} linkTo function
 */
export const useLinkTo = () => {
  const pathStructure = useSelector(state => state.root.router.get('paths', Map()))
  return (path, params, queryParams) => {
    return linkTo(path, params, pathStructure, queryParams)
  }
}
