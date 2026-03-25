import React, { useRef } from 'react'
import PropTypes from 'prop-types'

import './AddressCard.scss'

import { Card, CardSimpleContent, CardBox } from '@leveris/library-card'
import GoogleStaticMap from '@leveris/library-google-static-map'
import { createBem } from '@leveris/library-utils/bem'
import { useSize } from '@leveris/library-utils/element'

const bem = createBem('lib-address-card')

const MAX_MAP_HEIGHT = 500

/**
 * Card with map
 * @param {Object} props
 * @param {ReactNode} props.title
 * @param {ReactNode} props.header
 * @param {ReactNode} props.footer
 * @param {array} props.modifiers
 * @param {string} props.contentClassName
 * @param {string} props.map
 * @return {ReactElement}
 */
const AddressCard = ({
  children,
  title,
  className,
  header,
  footer,
  map,
  contentClassName,
  modifiers,
  ...props
}) => {
  const mapRef = useRef(null)
  const size = useSize(mapRef)

  return (
    <Card
      modifiers={[Card.WIDTH_MODIFIER[2], ...modifiers]}
      className={className}
      {...props}
    >
      <CardSimpleContent
        title={title}
        header={header}
        footer={footer}
        className={contentClassName}
      >
        {children}
      </CardSimpleContent>
      <CardBox
        modifiers={[CardBox.MODIFIER.NO_PADDING]}
        ref={mapRef}
      >
        <GoogleStaticMap
          openMap
          center={map}
          className={bem('map')}
          width={size.width}
          height={Math.min(size.height, MAX_MAP_HEIGHT)}
        />
      </CardBox>
    </Card>
  )
}

AddressCard.propTypes = {
  title: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
  contentClassName: PropTypes.string,
  header: PropTypes.node,
  footer: PropTypes.node,
  map: PropTypes.string.isRequired,
  modifiers: PropTypes.array,
}

AddressCard.defaultProps = {
  title: undefined,
  children: undefined,
  className: undefined,
  contentClassName: undefined,
  header: undefined,
  footer: undefined,
  modifiers: [],
}

export default AddressCard
