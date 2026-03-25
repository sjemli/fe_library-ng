import React, { Component } from 'react'
import { FormattedMessage } from 'react-intl'
import PropTypes from 'prop-types'

import Multiselect from '@leveris/library-multiselect'
import Pill from '@leveris/library-ui-pill'
import { isDefined } from '@leveris/library-utils/common'
import { isPlainObject } from '@leveris/library-utils/object'
import {
  WIDTH_MODIFIER,
  MODIFIER,
} from '@leveris/library-common/constants/input'

import messages from './messages'

const BASE_CLASS_NAME = 'ldb-lib-multiselect'

/**
 * Multiselect with pills as its value
 */
class MultiselectWithPills extends Component {

  static WIDTH_MODIFIER = WIDTH_MODIFIER
  static MODIFIER = MODIFIER

  static propTypes = {
    showTextTreshold: PropTypes.number,
  }

  static defaultProps = {
    showTextTreshold: undefined,
  }

  /**
   * @constructor
  */
  constructor() {
    super(...arguments)

    this.renderValue = this.renderValue.bind(this)
  }

  /**
   * Render multiselect values as Pills
   *
   * @param {Array.<Object>} values
   *
   * @returns {ReactNode}
   */
  renderPills(values) {
    const {
      disabled,
      modifiers = [],
    } = this.props

    const isInTable = Array.isArray(modifiers) && modifiers.indexOf(MODIFIER.TABLE) !== -1

    return values.map(val => {
      let modifiers = [
        isInTable
          ? Pill.SIZE_MODIFIER.S
          : Pill.SIZE_MODIFIER.M,
      ]

      if (disabled) {
        modifiers = modifiers.concat(Pill.COLOR_MODIFIER.DISABLED)
      }

      if (isDefined(val.modifiers)) {
        modifiers = modifiers.concat(val.modifiers)
      }

      if (isPlainObject(val)) {
        if (val.disabled) {
          modifiers = modifiers.concat(Pill.COLOR_MODIFIER.DISABLED)
        }
        val = val.label
      }

      return (
        <Pill
          key={val}
          modifiers={modifiers}
          className={`${BASE_CLASS_NAME}__pill`}
        >
          {val}
        </Pill>
      )
    })
  }

  /**
   * Render selected items counts text instead of values itself
   *
   * @param {number} selectedValuesCount
   *
   * @returns {ReactNode}
   */
  renderSelectedText(selectedValuesCount) {
    const selectedItemsText = (selectedValuesCount !== 0)
      ? <FormattedMessage {...messages.itemsSelected} values={{ count: selectedValuesCount }} />
      : ''

    return (
      <div className={`${BASE_CLASS_NAME}__selected-text`}>
        <span>{selectedItemsText}</span>
      </div>
    )
  }

  /**
   * Render multiselect value
   *
   * @param {Array} value
   *
   * @returns {ReactElement}
   */
  renderValue(value) {
    const {
      showTextTreshold,
    } = this.props

    if (!Array.isArray(value)) {
      return false
    }
    //if count of selected items is bigger than given treshold show text with items count
    if (value.length >= showTextTreshold) {
      return this.renderSelectedText(value.length)
    }

    return this.renderPills(value)

  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    return (
      <Multiselect
        renderValue={this.renderValue}
        groupMultiselectWithPills={`${BASE_CLASS_NAME}__group`}
        inputMultiselectWithPills={`${BASE_CLASS_NAME}__input`}
        {...this.props}
      />
    )
  }
}

export default MultiselectWithPills
