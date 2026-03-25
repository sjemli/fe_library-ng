import React, { Component, createRef } from 'react'
import PropTypes from 'prop-types'

import { isDefined } from '@leveris/library-utils/common'
import { composeClassName } from '@leveris/library-utils/components'
import {
  setLocalId,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'
import ValidationMessage from '@leveris/library-validation-message'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'

/**
 * Text input component
 */
export class InputLayout extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER

  static propTypes = {
    formProps: PropTypes.object,
    baseClassName: PropTypes.string,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    beforeAddon: PropTypes.node,
    afterAddon: PropTypes.node,
    labelClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    validationClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
  }

  static defaultProps = {
    formProps: {},
    baseClassName: 'input',
    label: '',
    secondaryLabel: '',
    beforeAddon: '',
    afterAddon: '',
    labelClassName: '',
    secondaryLabelClassName: '',
    groupClassName: '',
    validationClassName: '',
    noValidation: false,
    modifiers: '',
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)
    setLocalId(this)
  }

  layoutRef = createRef()

  /**
   * Get layut ref element
   * @return {Element}
   */
  getLayoutRef() {
    return this.layoutRef
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      formProps = {},
      label,
      secondaryLabel,
      validationClassName,
      noValidation,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      modifiers,
      beforeAddon,
      afterAddon,
      children,
      baseClassName,
    } = this.props

    const {
      error,
      valid = true,
      requirement,
    } = formProps

    const classNamesProps = {
      formProps,
      labelClassName,
      secondaryLabelClassName,
      groupClassName: composeClassName(
        groupClassName,
        (isDefined(beforeAddon) || isDefined(afterAddon)) && `${baseClassName}__group_addon`
      ),
      noValidation,
      modifiers,
    }

    const {
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
    } = composeClassNames(classNamesProps, baseClassName)

    return (
      <div
        className={groupFullClassName}
        ref={this.layoutRef}
      >
        {(label || secondaryLabel) &&
          <div className={`${baseClassName}__label-container`}>
            {label &&
              <label
                className={labelFullClassName}
                htmlFor={this.localId}
              >
                <span className={`${baseClassName}__requirement`}>
                  {requirement}
                </span>
                {label}
              </label>
            }
            {secondaryLabel &&
              <label className={secondaryLabelFullClassName}>
                {secondaryLabel}
              </label>
            }
          </div>
        }

        {isDefined(beforeAddon) &&
          beforeAddon
        }

        {React.Children.only(children)}

        {isDefined(afterAddon) &&
          afterAddon
        }

        {!noValidation && (
          <div className={`${baseClassName}__validation-container`}>
            <ValidationMessage
              show={!valid}
              error={error}
              className={validationClassName}
            />
          </div>
        )}

        {secondaryLabel && (
          <label className={`${baseClassName}__secondary-inline-label`}>
            {secondaryLabel}
          </label>
        )}

      </div>
    )
  }
}

export default InputLayout
