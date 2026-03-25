import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  connectField,
} from '@leveris/form'
import addReducerLocation, {
  FORM_REDUCER_LOCATION,
} from '@leveris/library-utils/forms'

/**
 * Connected form field
 */
class ConnectedField extends Component {

  static propTypes = {
    formOptions: PropTypes.object,
    inputComponent: PropTypes.func,
    inputRef: PropTypes.oneOfType([
      PropTypes.func,
      PropTypes.shape({ current: PropTypes.instanceOf(Element) }),
    ]),
  }

  static defaultProps = {
    formOptions: {},
    inputComponent: () => { },
    inputRef: () => { },
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      formOptions = {},
      inputComponent: InputComponent,
      inputRef,
      ...props
    } = this.props

    return (
      <InputComponent
        formOptions={{
          reducerLocation: FORM_REDUCER_LOCATION,
          ...formOptions,
        }}
        {...props}
        ref={inputRef}
      />
    )
  }
}

export default addReducerLocation(connectField(ConnectedField))
