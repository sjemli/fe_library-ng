import React, { PureComponent, createRef } from 'react'
import PropTypes from 'prop-types'

import { isDefined } from '@leveris/library-utils/common'
import { HAS_ERROR_CLASS_NAME } from '@leveris/library-common/constants/input'

const BLOCK_NAME = 'lib-validation-scroll'

/**
 * Scroll to first validation error in form
 */
export class ValidateScroll extends PureComponent {

  /**
   * React props types
   * @type {Object}
   */
  static propTypes = {
    children: PropTypes.node.isRequired,
    formStatusProps: PropTypes.shape({
      valid: PropTypes.bool.isRequired,
      submitting: PropTypes.bool.isRequired,
    }),
    // For non form
    /* eslint-disable-next-line react/no-unused-prop-types*/
    valid: PropTypes.bool,
    /* eslint-disable-next-line react/no-unused-prop-types*/
    submitting: PropTypes.bool,
  }

  /**
   * Default react props
   * @type {Object}
   */
  static defaultProps = {
    valid: true, // True for always check
    submitting: false,
    formStatusProps: undefined,
  }

  /**
   * Component did update
   * @param {Object} prevProps
   * @return {void}
   */
  componentDidUpdate(prevProps) {
    const prevFormStatus = this.getFormStatus(prevProps)
    const formStatus = this.getFormStatus(this.props)

    if (prevFormStatus.submitting !== formStatus.submitting && formStatus.submitting === true) {
      if (formStatus.valid === false) {
        const invalidInput = this.ref.current.getElementsByClassName(HAS_ERROR_CLASS_NAME)[0]
        if (isDefined(invalidInput)) {
          const inputElement = invalidInput.querySelector('input, select, textarea')

          if (inputElement !== null) {
            inputElement.focus()
          }
          invalidInput.scrollIntoView()
        }
      }
    }
  }

  /**
   * @type {function}
   */
  ref = createRef()

  /**
   * Get form status from props
   * @param {Object} props
   * @return {Object}
   */
  getFormStatus(props) {
    const {
      formStatusProps: {
        valid = props.valid,
        submitting = props.submitting,
      } = {},
    } = props

    return {
      valid,
      submitting,
    }
  }

  /**
   * Renderer
   * @return {ReactNode}
   */
  render() {
    const { children } = this.props

    return (
      <div
        className={BLOCK_NAME}
        ref={this.ref}
      >
        {children}
      </div>
    )
  }
}

export default ValidateScroll
