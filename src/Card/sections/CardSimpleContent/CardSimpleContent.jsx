import React from 'react'
import PropTypes from 'prop-types'

import {
  apiStatePropType,
} from '@leveris/library-utils/reducer'

import CardBox from '../CardBox'
import CardHeader from '../CardHeader'
import CardSimpleContentBody from './CardSimpleContentBody'

/**
 * Simple card content
 * It is for multiple simple card contents
 *
 * @param {Object} props
 * @param {ReactNode} props.title
 * @param {ReactNode} props.header
 * @param {ReactNode} props.footer
 * @param {Object} props.dataState
 * @param {function} props.onRefresh
 * @param {String} props.className
 * @return {ReactElement}
 */
const CardSimpleContent = ({
  title,
  header,
  footer,
  dataState,
  onRefresh,
  children,
  className,
}) => {
  return (
    <CardBox className={className}>
      <CardHeader title={title}>{header}</CardHeader>
      <CardSimpleContentBody
        footer={footer}
        dataState={dataState}
        onRefresh={onRefresh}
      >
        {children}
      </CardSimpleContentBody>
    </CardBox>
  )
}

CardSimpleContent.propTypes = {
  title: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
  header: PropTypes.node,
  footer: PropTypes.node,
  dataState: apiStatePropType,
  onRefresh: PropTypes.func,
}

CardSimpleContent.defaultProps = {
  title: undefined,
  children: undefined,
  className: undefined,
  header: undefined,
  footer: undefined,
  dataState: {},
  onRefresh: undefined,
}

export default CardSimpleContent
