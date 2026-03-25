import React from 'react'
import PropTypes from 'prop-types'

import { apiStatePropType } from '@leveris/library-utils/reducer'

import Card from '../Card'
import CardSimpleContent from '../sections/CardSimpleContent'

/**
 * Simple card component
 * @param {Object} props
 * @param {ReactNode} props.title
 * @param {ReactNode} props.header
 * @param {ReactNode} props.footer
 * @param {array} props.modifiers
 * @param {Object} props.dataState
 * @param {function} props.onRefresh

 * @return {ReactElement}
 */
const SimpleCard = ({
  title,
  children,
  className,
  header,
  footer,
  modifiers,
  dataState,
  onRefresh,
  ...props
}) => {
  return (
    <Card
      className={className}
      modifiers={modifiers}
      {...props}
    >
      <CardSimpleContent
        title={title}
        header={header}
        footer={footer}
        dataState={dataState}
        onRefresh={onRefresh}
      >
        {children}
      </CardSimpleContent>
    </Card>
  )
}

SimpleCard.WIDTH_MODIFIER = Card.WIDTH_MODIFIER
SimpleCard.COLOR_MODIFIER = Card.COLOR_MODIFIER

SimpleCard.propTypes = {
  title: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
  header: PropTypes.node,
  footer: PropTypes.node,
  modifiers: PropTypes.array,
  dataState: apiStatePropType,
  onRefresh: PropTypes.func,
}

SimpleCard.defaultProps = {
  title: undefined,
  children: undefined,
  className: undefined,
  header: undefined,
  footer: undefined,
  modifiers: [Card.WIDTH_MODIFIER[1]],
  dataState: {},
  onRefresh: undefined,
}

export default SimpleCard
