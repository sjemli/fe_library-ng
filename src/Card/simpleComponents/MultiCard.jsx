import React from 'react'
import PropTypes from 'prop-types'

import Card from '../Card'
import CardBox from '../sections/CardBox'
import CardHeader from '../sections/CardHeader'
import CardFooter from '../sections/CardFooter'
import CardBody from '../sections/CardBody'

/**
 * Card component with multiple columns and one title and one footer
 *
 * CardBox for each child
 * It supports multiple child
 * It also supports array as children (but you must specify key for each child)
 *
 * @param {Object} props
 * @param {ReactNode} props.title
 * @param {ReactNode} props.header
 * @param {ReactNode} props.footer
 * @param {array} props.modifiers
 * @example
 *  <MultiCard
 *    title={'Card title (one for all columns '}
 *    modifiers={[Card.WIDTH_MODIFIER[2]]}
 *    className={'class-name-for-card'}
 *  >
 *    <div>{'Content of first column'}</div>
 *    <div>{'Content of second column'}</div>
 *  </MultiCard>
 * @return {ReactElement}
 */
const MultiCard = ({ title, children, className, header, footer, modifiers, ...props }) => {
  return (
    <Card
      className={className}
      modifiers={modifiers}
      {...props}
    >
      <CardBox>
        <CardHeader title={title}>{header}</CardHeader>
        <CardBox
          modifiers={[
            CardBox.MODIFIER.ROW,
            CardBox.MODIFIER.NO_PADDING,
          ]}
        >
          {React.Children.map(children, child => (
            <CardBody>{child}</CardBody>
          ))}
        </CardBox>
        <CardFooter>{footer}</CardFooter>
      </CardBox>
    </Card>
  )
}

MultiCard.WIDTH_MODIFIER = Card.WIDTH_MODIFIER
MultiCard.COLOR_MODIFIER = Card.COLOR_MODIFIER

MultiCard.propTypes = {
  title: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
  header: PropTypes.node,
  footer: PropTypes.node,
  modifiers: PropTypes.array,
}

MultiCard.defaultProps = {
  title: undefined,
  children: undefined,
  className: undefined,
  header: undefined,
  footer: undefined,
  modifiers: [Card.WIDTH_MODIFIER[2]],
}

export default MultiCard
