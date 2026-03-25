import { Component } from 'react'
import PropTypes from 'prop-types'
import Immutable, { Iterable } from 'immutable'
import { connect } from 'react-redux'

import { showModal, hideModal } from './actions'

/**
 * Modal Wrapper component
 */
export class ModalWrapper extends Component {

  static propTypes = {
    show: PropTypes.bool,
    showModal: PropTypes.func,
    hideModal: PropTypes.func,
  }

  static defaultProps = {
    show: false,
    showModal: () => {},
    hideModal: () => {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.warn('DEPRECATED: ModalWrapper is deprecated use new Modal usage')
    }
  }

  /**
   * Component  will mount
   */
  componentDidMount() {
    const { show, showModal, children } = this.props
    if (show) {
      showModal(children)
    }
  }

  /**
   * Component  will recive props
   * @param {Object} prevProps
   */
  componentDidUpdate(prevProps) {
    const props = this.props
    const { showModal, hideModal } = props
    const { show, children } = prevProps

    if (show && !props.show) {
      hideModal()
    } else if (!show && props.show) {
      showModal(children)
    } else if (props.show) {
      for (const prop in props) {
        if (Object.prototype.hasOwnProperty.call(props, prop) &&
          prop !== 'children' &&
          prop !== 'showModal' &&
          prop !== 'hideModal' &&
          prop !== 'show' &&
          this.areDifferent(props[prop], prevProps[prop])
        ) {
          showModal(children)
          return
        }
      }
    }
  }

  /**
   * Component  will unmount
   */
  componentWillUnmount() {
    this.props.hideModal()
  }

  /**
   * Checks the equality of two value.
   * Deep compares Immutable iterables,
   * but does simple check for other types of data.
   *
   * @param {*} newVal - first value to compare
   * @param {*} oldVal - second value to compare
   *
   * @return {Boolean}
   */
  areDifferent(newVal, oldVal) {
    if (Iterable.isIterable(newVal) &&
        Iterable.isIterable(oldVal) &&
        !Immutable.is(newVal, oldVal)
    ) {
      return true
    }
    if (newVal !== oldVal) {
      return true
    }
  }

  /**
   * Renderer
   *
   * @return {ReactNode}
   */
  render() {
    return false
  }

}

export default connect(undefined, {
  showModal,
  hideModal,
})(ModalWrapper)
