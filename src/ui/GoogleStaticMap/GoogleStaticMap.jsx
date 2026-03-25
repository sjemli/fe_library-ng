import React, { PureComponent } from 'react'
import { Map, fromJS } from 'immutable'
import PropTypes from 'prop-types'

import { isDefined, isEmptyString, isUndefined } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'

import Anchor from '@leveris/library-anchor'

import {
  PRIVATE_MAP_URL,
  PUBLIC_STATIC_MAP_URL,
  PRIVATE_STATIC_MAP_URL,
  FORMAT,
  MAP_TYPE,
  MARKER_SIZE,
  MARKER_PREDEFINED_COLOR,
} from './constants'

const BLOCK_NAME = 'google-static-map'

const locationProps = PropTypes.oneOfType([
  PropTypes.string,
  PropTypes.shape({
    streetName: PropTypes.string.isRequired,
    streetNumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    city: PropTypes.string.isRequired,
    postCode: PropTypes.string,
  }),
]).isRequired

/**
 * Google static map component
 * Return image with static map
 */
export class GoogleStaticMap extends PureComponent {

  static FORMAT = FORMAT

  static MAP_TYPE = MAP_TYPE

  static MARKER_SIZE = MARKER_SIZE

  static MARKER_PREDEFINED_COLOR = MARKER_PREDEFINED_COLOR

  static propTypes = {
    openMap: PropTypes.bool,
    token: PropTypes.string,
    center: locationProps,
    zoom: PropTypes.number,
    scale: PropTypes.oneOfType([PropTypes.bool, PropTypes.number]),
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
    markers: PropTypes.arrayOf(PropTypes.shape({
      location: locationProps,
      size: PropTypes.oneOf(Map(MARKER_SIZE).toArray()),
      color: PropTypes.string,
      label: PropTypes.string,
    })),
    mapType: PropTypes.oneOf(Map(MAP_TYPE).toArray()),
    format: PropTypes.oneOf(Map(FORMAT).toArray()),
  }

  static defaultProps = {
    width: 390,
    height: 400,
    zoom: 15,
    scale: 2,
    mapType: MAP_TYPE.ROADMAP,
    format: FORMAT.PNG,
    openMap: false,
    token: '',
    center: '',
    markers: [],
  }

  /**
   * Helper foe return bade url google static map
   * @return {string}
   */
  getStaticMapUrl() {
    return isDefined(this.props.token) ? PRIVATE_STATIC_MAP_URL : PUBLIC_STATIC_MAP_URL
  }

  /**
   * Parse location
   * @param {string|object} location
   * @return {string}
   */
  parseLocation(location) {
    if (typeof location === 'string') {
      return location
    }
    const streetNumber = isDefined(location.streetNumber) ? ` ${location.streetNumber}` : ''
    const street = `${location.streetName}${streetNumber}`
    const address = ([
      street,
      location.city,
      location.postCode,
    ]).filter(item => isDefined(item) || !isEmptyString(item))

    return address.join(',')
  }

  /**
   * Parse markers to query
   * @param {Imutable.List} markers
   * @return {string}
   */
  parseMarkers(markers) {
    return markers.reduce((reduced, item) => {
      if (!item.isEmpty()) {
        const mark = item.reduce((markReduced, value, key) => {
          if (isDefined(value) && key !== 'location') {
            markReduced.push(`${key}:${value}`)
          } else {
            markReduced.push(value)
          }
          return markReduced
        }, []).join('|')
        reduced.push(`markers=${mark}`)
      }
      return reduced
    }, []).join('&')
  }

  /**
   * Generate query string for google static map
   * @return {string}
   */
  generateQueryString() {
    const {
      token,
      center,
      width,
      height,
      markers,
      zoom,
      scale,
      mapType,
      format,
    } = this.props
    let marks = markers
    if (isUndefined(marks)) {
      marks = [{
        location: this.parseLocation(center),
      }]
    }

    const queries = fromJS({
      key: token,
      center: encodeURIComponent(this.parseLocation(center)),
      size: `${width}x${height}`,
      markers: marks,
      zoom,
      scale,
      mapType,
      format,
    }).reduce((reduced, value, key) => {
      if (isDefined(value)) {
        if (key === 'markers') {
          reduced.push(this.parseMarkers(value))
        } else {
          reduced.push(`${key}=${value}`)
        }
      }
      return reduced
    }, [])

    return queries.join('&')
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      center,
      className,
      width,
      height,
      openMap,
    } = this.props
    const classes = composeClassName(BLOCK_NAME, className)
    const mapSrc = `${this.getStaticMapUrl()}?${this.generateQueryString()}`
    const parsedLoc = this.parseLocation(center)

    if (openMap) {
      return (
        <Anchor
          className={classes}
          href={`${PRIVATE_MAP_URL}?api=1&query=${encodeURI(parsedLoc)}`}
          target="_blank"
        >
          <img
            className={`${BLOCK_NAME}__map`}
            src={mapSrc}
            width={width}
            height={height}
            alt={parsedLoc}
          />
        </Anchor>
      )
    }

    return (
      <img
        className={classes}
        src={mapSrc}
        width={width}
        height={height}
        alt={parsedLoc}
      />
    )
  }
}

export default GoogleStaticMap
