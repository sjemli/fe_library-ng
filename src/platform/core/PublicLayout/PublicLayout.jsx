import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Switch } from 'react-router-dom'

import { createBem } from '@leveris/library-utils/bem'

import Expired from '@leveris/library-expired'

import {
  PATH_NAMES,
} from '../navigation/constants'
import {
  createRoute,
} from '../navigation/utils'

const BLOCK_NAME = 'public-layout'
const bem = createBem(BLOCK_NAME)

/**
 * Public layout
 */
export class PublicLayout extends Component {
  static propTypes = {
    paths: PropTypes.object.isRequired,
  }

  /**
   * Renders Public layout
   * @returns {ReactElement}
   */
  render() {
    const {
      paths,
    } = this.props

    return (
      <div className={bem()}>
        <div className={bem('container')}>
          <div className={bem('logo-container')}>
            <div className={bem('logo')} />
          </div>

          <div className={bem('box')}>
            <Switch>
              {createRoute(paths, PATH_NAMES.EXPIRED, Expired)}
              {createRoute(paths, PATH_NAMES.USER_ACTIVATION)}
              {createRoute(paths, PATH_NAMES.FORGOTTEN_PASSWORD_UNLOCK)}
              {createRoute(paths, PATH_NAMES.FORGOTTEN_PASSWORD)}
              {createRoute(paths, PATH_NAMES.RESET_PASSWORD)}
              {createRoute(paths, PATH_NAMES.LOGIN)}
            </Switch>
            <footer className={bem('footer')} />
          </div>

        </div>
      </div>
    )
  }
}

export default PublicLayout
