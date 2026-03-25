import React, { Component } from 'react'
import PropTypes from 'prop-types'

import {
  MODIFIER,
  WIDTH_MODIFIER,
} from '@leveris/library-common/constants/input'
import { InputLayout } from '@leveris/library-input'
import {
  isUndefined,
} from '@leveris/library-utils/common'
import {
  setLocalId,
} from '@leveris/library-utils/inputUtils'
import { composeClassName } from '@leveris/library-utils/components'

import RangeInputs from './RangeInputs'

const BLOCK_NAME = 'lib-range'

/**
 * Range component
 */
export default class Range extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER
  static MODIFIER = MODIFIER

  static propTypes = {
    groupClassName: PropTypes.string,
    formProps: PropTypes.object,
  }

  static defaultProps = {
    groupClassName: undefined,
    formProps: {},
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps,
      groupClassName,
      ...props
    } = this.props

    const {
      valid,
      error: {
        message: {
          valueKey,
        } = {},
      } = {},
    } = formProps

    return (
      <InputLayout
        id={this.localId}
        baseClassName={
          composeClassName(BLOCK_NAME, 'input')
        }
        groupClassName={
          composeClassName(
            groupClassName,
            (!valid && isUndefined(valueKey)) && 'range-error'
          )
        }
        formProps={formProps}
        {...props}
      >
        <RangeInputs
          formProps={formProps}
          {...props}
        />
      </InputLayout>
    )
  }
}
