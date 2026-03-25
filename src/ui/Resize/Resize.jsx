import React, { Component, Children } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { isFunction } from '@leveris/library-utils/common'

/**
 * Rerender children on window resize,
 * and/or call a callback
 */
export class Resize extends Component {

  static propTypes = {
    onResize: PropTypes.func,
  }

  static defaultProps = {
    onResize: () => {},
  }

  /**
   * @constructor
   * @extends {React.Component}
   */
  constructor() {
    super(...arguments)

    this.handleResize = bindFunction(this.handleResize, this)
    this.state = {
      counter: 0,
    }
  }

  /**
   * Bind onResize
   */
  componentDidMount() {
    window.addEventListener('resize', this.handleResize)
  }

  /**
   * Unbind onResize
   */
  componentWillUnmount() {
    window.removeEventListener('resize', this.handleResize)
  }

  /**
   * Call onResize callback if the width changed
   */
  handleResize() {
    const {
      onResize,
    } = this.props

    if (isFunction(onResize)) {
      onResize()
    }

    this.setState({
      counter: this.state.counter + 1,
    })
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      children,
    } = this.props


    // if there's only one child,
    // we don't have to put it inside another node
    if (Children.count(children) === 1) {
      const child = React.cloneElement(children, {
        resizeCounter: this.state.counter,
      })

      return Children.only(child)

    } else {
      const updatedChildren = Children.map(children, child =>
        React.cloneElement(child, {
          resizeCounter: this.state.counter,
        })
      )

      return (
        <div className="resize-component">
          {updatedChildren}
        </div>
      )
    }
  }

}

export default Resize
