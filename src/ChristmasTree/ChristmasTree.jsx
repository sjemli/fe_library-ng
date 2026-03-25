import React, { Component } from 'react'
import moment from 'moment'

import { createBem } from '@leveris/library-utils/bem'

const bem = createBem('lib-christmas-tree')

/**
 * Christmas tree component
 */
class ChristmasTree extends Component {

  /**
   * Renderer
   *
   * @return {ReactNode}
   */
  render() {
    if (moment().isBetween('2019-12-10', '2020-01-02', 'd', []) === false) {
      return false
    }

    return (
      <div className={bem()}>
        <div className={bem('container')}>

          <div className={bem('star')} />

          <div className={bem('pressie')}>
            <div className={bem('cover')} />
            <div className={bem('wrap')} />
            <div className={bem('ribbon')} />
          </div>

          <div className={bem('tree')}>
            <div className={bem('base')} />
            <div className={bem('layer')}>
              <div className={bem('line')} />
              <div className={bem('bauble', 'one')} />
            </div>

            <div className={bem('layer', 'two')}>
              <div className={bem('line', 'two')} />
              <div className={bem('bauble', 'two')} />
              <div className={bem('sock')}>
                <div className={bem('top')} />
                <div className={bem('foot')} />
              </div>
            </div>

            <div className={bem('layer', 'tree')}>
              <div className={bem('line', 'tree')} />
              <div className={bem('bauble', 'tree')} />
              <div className={bem('sock', 'two')}>
                <div className={bem('top')} />
                <div className={bem('foot', 'two')} />
              </div>
            </div>
          </div>

          <div className={bem('layer', 'four')}>
            <div className={bem('bauble', 'four')} />
            <div className={bem('star', 'two')} />
            <div className={bem('line', 'four')} />
          </div>
        </div>
      </div>
    )
  }
}

export default ChristmasTree
