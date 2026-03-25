import React, { useMemo } from 'react'
import PropTypes from 'prop-types'

import Card, { CardSimpleContentBody, CardHeader, CardBox } from '@leveris/library-card'
import { createBem } from '@leveris/library-utils/bem'
import {
  apiStatePropType,
} from '@leveris/library-utils/reducer'
import { composeClassName } from '@leveris/library-utils/components'

const bem = createBem('lib-paper')

/**
 * Paper component
 * Like card component - full width, no animation, no max-height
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
const Paper = ({ children, title, header, dataState, onRefresh, footer, className }) => {
  const classNames = useMemo(() => composeClassName(className, bem()), [className])
  return (
    <Card
      modifiers={[
        Card.MODIFIER.NO_ANIMATION,
        Card.WIDTH_MODIFIER.FULL,
      ]}
      className={classNames}
    >
      <CardBox
        modifiers={[
          CardBox.MODIFIER.NO_MAX_HEIGHT,
        ]}
      >
        <CardHeader title={title}>{header}</CardHeader>
        <CardSimpleContentBody
          className={bem('content')}
          dataState={dataState}
          onRefresh={onRefresh}
          footer={footer}
        >
          {children}
        </CardSimpleContentBody>
      </CardBox>
    </Card>
  )
}

Paper.propTypes = {
  title: PropTypes.node,
  header: PropTypes.node,
  footer: PropTypes.node,
  dataState: apiStatePropType,
  onRefresh: PropTypes.func,
  children: PropTypes.node,
}

Paper.defaultProps = {
  title: undefined,
  header: undefined,
  footer: undefined,
  dataState: {},
  onRefresh: undefined,
  children: undefined,
}

export default Paper
