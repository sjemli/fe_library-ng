import React, { Component } from 'react'
import PropTypes from 'prop-types'

import { bindFunction } from '@leveris/library-utils/errors'
import { filterInputProps } from '@leveris/library-utils/props'
import { composeClassName } from '@leveris/library-utils/components'
import {
  setLocalId,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'
import {
  WIDTH_MODIFIER,
  RADIO_OPTIONS,
} from '@leveris/library-common/constants/input'

export const baseClassName = 'radio'

/**
 * Basic radio component
 */
export class Radio extends Component {
  static RADIO_OPTIONS = RADIO_OPTIONS
  static WIDTH_MODIFIER = WIDTH_MODIFIER

  static propTypes = {
    label: PropTypes.node,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    labelContainerClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    name: PropTypes.string,
    option: PropTypes.oneOf(Object.values(RADIO_OPTIONS)),
    modifiers: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.array,
    ]),
    value: PropTypes.string,
    inline: PropTypes.bool,
    description: PropTypes.node,
  }

  static contextTypes = {
    handleChildEvent: PropTypes.func,
    radioGroupObserver: PropTypes.object,
    radioGroupName: PropTypes.string,
    radioOption: PropTypes.string,
  }

  static defaultProps = {
    label: '',
    inputClassName: '',
    labelClassName: '',
    groupClassName: '',
    labelContainerClassName: '',
    noValidation: false,
    name: '',
    option: undefined,
    modifiers: '',
    value: undefined,
    inline: false,
    description: undefined,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    setLocalId(this)

    if (this.context.radioGroupObserver) {
      this.state = { value: undefined }
      this.handleUpdateValue = bindFunction(this.handleUpdateValue, this)
    }

    this.handleInputEvents = bindFunction(this.handleInputEvents, this)
  }

  /**
   * Subscribe to radio group when present
   */
  componentDidMount() {
    if (this.context.radioGroupObserver) {
      this.context.radioGroupObserver.subscribe(this.handleUpdateValue)
    }
  }

  /**
   * Subscribe to radio group when present
   */
  componentWillUnmount() {
    if (this.context.radioGroupObserver) {
      this.context.radioGroupObserver.unsubscribe(this.handleUpdateValue)
    }
  }

  /**
   * Update value from radio group
   * @param {string} value
   */
  handleUpdateValue(value) {
    this.setState({ value })
  }

  /**
   * Propagate event to radio group if present
   * @param {SyntheticEvent} event
   */
  handleInputEvents(event) {
    if (this.context.handleChildEvent) {
      this.context.handleChildEvent(event)
    }
  }

  /**
   * Render component
   *
   * @returns {ReactElement}
   */
  render() {
    const {
      label,
      noValidation,
      inputClassName,
      labelClassName,
      labelContainerClassName,
      groupClassName,
      name,
      value,
      option,
      inline,
      modifiers = [],
      description,
      ...props
    } = this.props

    const {
      radioGroupName: radioContextGroupName,
      radioOption: radioContextOption,
      radioGroupName,
    } = this.context

    const radioOption = option || radioContextOption || RADIO_OPTIONS.SIMPLE

    const classNamesProps = {
      inputClassName,
      labelClassName,
      groupClassName,
      noValidation,
      modifiers: [
        `${baseClassName}_${radioOption}`,
        inline && `${baseClassName}_inline`,
        ...modifiers,
      ],
    }
    const {
      groupFullClassName,
      labelFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, baseClassName)

    const filteredProps = filterInputProps(props)

    const labelClasses = composeClassName(
      labelFullClassName,
      !label && `${labelFullClassName}_no-label`
    )

    const labelContainerClasses = composeClassName(
      `${baseClassName}__label-container`,
      labelContainerClassName,
    )

    const radioName = radioContextGroupName || name

    const checked = radioGroupName && this.state.value === value

    const showDescription = !label && description

    return (
      <div className={groupFullClassName}>
        <input
          type="radio"
          checked={checked}
          onChange={this.handleInputEvents}
          onFocus={this.handleInputEvents}
          onBlur={this.handleInputEvents}
          className={inputFullClassName}
          id={this.localId}
          name={radioName}
          value={value}
          {...filteredProps}
        />

        <label
          className={labelClasses}
          htmlFor={this.localId}
        >
          <div className={labelContainerClasses} >
            {label}
          </div>
        </label>
        {showDescription && (
          <div className={`${labelFullClassName}_description`}>
            {description}
          </div>
        )}

        <div className={`${baseClassName}__check`} />
      </div>
    )
  }
}

export default Radio
