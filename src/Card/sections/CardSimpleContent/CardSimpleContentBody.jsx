import React from 'react'
import PropTypes from 'prop-types'

import LoadStatus from '@leveris/library-load-status'
import {
  apiStatePropType,
  API_STATE_NAMES,
} from '@leveris/library-utils/reducer'
import {
  isDefined,
} from '@leveris/library-utils/common'
import {
  createBem,
} from '@leveris/library-utils/bem'

import CardFooter from '../CardFooter'
import CardBody from '../CardBody'

const BLOCK_NAME = 'lib-card-simple-content'
const bem = createBem(BLOCK_NAME)

/**
 * Simple card content body
 * It is for simple card content without cardbox
 *
 * @param {Object} props
 * @param {ReactNode} props.footer
 * @param {Object} props.dataState
 * @param {function} props.onRefresh
 * @param {ReactNode} props.children
 * @return {ReactElement}
 */
const CardSimpleContentBody = ({
  footer,
  dataState,
  onRefresh,
  children,
}) => {
  const {
    [API_STATE_NAMES.REQUESTING]: requesting,
    [API_STATE_NAMES.LOADED]: loaded,
    [API_STATE_NAMES.ERROR]: error,
  } = dataState

  const loading = requesting || (isDefined(loaded) && loaded === false)

  if (loading || error) {
    return (
      <LoadStatus
        error={error}
        loading={loading}
        onRefresh={onRefresh}
        className={bem('load-status')}
      />
    )
  }

  return (
    <>
      <CardBody>{children}</CardBody>
      <CardFooter>{footer}</CardFooter>
    </>
  )
}

CardSimpleContentBody.propTypes = {
  children: PropTypes.node,
  header: PropTypes.node,
  footer: PropTypes.node,
  dataState: apiStatePropType,
  onRefresh: PropTypes.func,
}

CardSimpleContentBody.defaultProps = {
  children: undefined,
  header: undefined,
  footer: undefined,
  dataState: {},
  onRefresh: undefined,
}

export default CardSimpleContentBody
