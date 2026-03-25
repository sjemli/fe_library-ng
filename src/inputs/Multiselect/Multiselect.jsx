import React, { Component } from 'react'
import { FormattedMessage } from 'react-intl'
import PropTypes from 'prop-types'
import AutosizeInput from 'react-input-autosize'

import commonMessages from '@leveris/library-common/messages/common'
import { filterInputProps } from '@leveris/library-utils/props'
import { bindFunction } from '@leveris/library-utils/errors'
import { isDefined, isFunction } from '@leveris/library-utils/common'
import { isPlainObject } from '@leveris/library-utils/object'
import { createBem } from '@leveris/library-utils/bem'
import { generateKey } from '@leveris/library-utils/math'
import { composeClassName } from '@leveris/library-utils/components'

import {
  hasValue,
  composeClassNames,
} from '@leveris/library-utils/inputUtils'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'

import ValidationMessage from '@leveris/library-validation-message'
import Checkbox from '@leveris/library-checkbox'

import messages from './messages'

const BLOCK_NAME = 'multiselect'

const ENTER_KEY_CODE = 13
const ESCAPE_KEY_CODE = 27

const bem = createBem(BLOCK_NAME)
/**
 * Text input component
 */
export class Multiselect extends Component {
  static WIDTH_MODIFIER = WIDTH_MODIFIER

  static propTypes = {
    formProps: PropTypes.object,
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    groupMultiselectWithPills: PropTypes.string,
    inputMultiselectWithPills: PropTypes.string,
    validationClassName: PropTypes.string,
    noValidation: PropTypes.bool,
    options: PropTypes.array,
    onChange: PropTypes.func,
    onBlur: PropTypes.func,
    onFocus: PropTypes.func,
    renderValue: PropTypes.func,
    dynamicOptions: PropTypes.bool,
    showNullOptionLabel: PropTypes.bool,
    nullOptionLabel: PropTypes.node,
    showSelectAll: PropTypes.bool,
    selectAllLabel: PropTypes.node,
    modifiers: PropTypes.oneOfType([ PropTypes.string, PropTypes.array ]),
    withSearch: PropTypes.bool,
    onlySingleValue: PropTypes.bool,
    disabled: PropTypes.bool,
  }

  static defaultProps = {
    formProps: {},
    label: '',
    secondaryLabel: '',
    inputClassName: '',
    labelClassName: '',
    secondaryLabelClassName: '',
    groupClassName: '',
    groupMultiselectWithPills: '',
    inputMultiselectWithPills: '',
    validationClassName: '',
    noValidation: false,
    options: [],
    onChange: undefined,
    onBlur: undefined,
    onFocus: undefined,
    renderValue: undefined,
    dynamicOptions: false,
    showNullOptionLabel: false,
    nullOptionLabel: '',
    showSelectAll: false,
    selectAllLabel: '',
    modifiers: '',
    withSearch: false,
    onlySingleValue: false,
    disabled: false,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = {
      showDropdown: false,
      filterText: '',
    }
    this.inputContainer = null
    this.inputRef = React.createRef()
    this.value = []
    this.checkboxes = []
    this.addCheckboxNode = bindFunction(this.addCheckboxNode, this)
    this.handleBlur = bindFunction(this.handleBlur, this)
    this.handleFocus = bindFunction(this.handleFocus, this)
    this.handleInputContainerKeyDown = bindFunction(this.handleInputContainerKeyDown, this)
    this.handleCheckboxKeyDown = bindFunction(this.handleCheckboxKeyDown, this)
    this.handleInputContainerClick = bindFunction(this.handleInputContainerClick, this)
    this.handleSearchChange = bindFunction(this.handleSearchChange, this)

    if (this.props.withSearch) {
      this.inputId = generateKey()
    }
  }

  /**
   * Handle options change
   */
  componentDidUpdate() {
    if (this.props.withSearch && this.state.showDropdown) {
      this.inputRef.current.focus()
    }
    if (this.props.dynamicOptions) {
      const newOptions = this.props.options
      const {
        onChange,
        formProps = {},
      } = this.props

      const value = this.value || []

      const newValue = value
        .filter(val => newOptions.find(option => option.value === val))

      if (value.length !== newValue.length) {
        if (isFunction(onChange)) {
          onChange([...newValue])
        }

        if (isFunction(formProps.onChange)) {
          formProps.onChange([...newValue])
        }
      }
    }
  }

  /**
   * Handle change on Select all checkbox
   *
   * @param {SynteticEvent} event
   */
  handleSelectAllChange(event) {
    const {
      options,
      onChange,
      formProps = {},
    } = this.props

    var newGroupValue = []

    if (event.target.checked) {
      options.map(option => newGroupValue.push(option.value))
    } else {
      newGroupValue = []
    }

    if (isFunction(onChange)) {
      onChange(newGroupValue)
    }

    if (isFunction(formProps.onChange)) {
      formProps.onChange(newGroupValue)
    }
  }

  /**
   * Handle value change
   *
   * @param {string} checkboxValue
   * @param {SynteticEvent} event
   */
  handleChange(checkboxValue, event) {
    event.stopPropagation()

    const {
      onChange,
      formProps = {},
      withSearch,
      onlySingleValue,
    } = this.props

    var newGroupValue = [...this.value]

    if (onlySingleValue) {
      if (event.target.checked) {
        newGroupValue = [checkboxValue]
      } else {
        newGroupValue = []
      }
    } else {
      if (event.target.checked) {
        newGroupValue.push(checkboxValue)

      } else {
        newGroupValue = newGroupValue.filter(val => val !== checkboxValue)
      }
    }

    if (isFunction(onChange)) {
      onChange(newGroupValue)
    }

    if (isFunction(formProps.onChange)) {
      formProps.onChange(newGroupValue)
    }

    if (withSearch) {
      this.setState({
        filterText: '',
      })
    }
  }

  /**
   * Blur event callback
   * for input container and checkboxes
   *
   * @param {SynteticEvent} event
   */
  handleBlur(event) {
    const {
      disabled,
    } = this.props

    if (disabled) {
      return
    }

    event.stopPropagation()

    window.setTimeout(() => {
      const focused = document.activeElement
      const isSearchInputFocused = this.props.withSearch && focused.id === this.inputId

      // if the input container
      // and none of the checkboxes are focused
      // and new focused element is not search input
      if (focused !== this.inputContainer
          && this.checkboxes.indexOf(focused) === -1
          && !isSearchInputFocused) {

        // hide the dropdown
        this.setState({
          showDropdown: false,
        })

        // and call onBlur callbacks
        const {
          onBlur,
          formProps = {},
        } = this.props

        if (isFunction(onBlur)) {
          onBlur()
        }

        if (isFunction(formProps.onBlur)) {
          formProps.onBlur()
        }
      }
    }, 0)
  }

  /**
   * Focus event callback
   *
   * @param {SynteticEvent} event
   */
  handleFocus(event) {
    const {
      disabled,
      onFocus,
      formProps = {},
    } = this.props

    if (disabled) {
      return
    }

    event.stopPropagation()

    if (isFunction(onFocus)) {
      onFocus()
    }

    if (isFunction(formProps.onFocus)) {
      formProps.onFocus()
    }
  }

  /**
   * Watch for Enter and Escape keydown
   * on input container
   *
   * @param {SynteticEvent} event
   */
  handleInputContainerKeyDown(event) {
    const {
      disabled,
    } = this.props

    if (disabled) {
      return
    }

    event.stopPropagation()

    // watch 'Escape' key
    if (event.keyCode === ESCAPE_KEY_CODE) {
      this.setState({
        showDropdown: false,
      })
    }

    // watch 'Enter' key
    if (event.keyCode === ENTER_KEY_CODE) {
      this.setState({
        showDropdown: !this.state.showDropdown,
      })
    }
  }

  /**
   * Watch for Escape keydown
   * on checkboxes
   *
   * @param {SynteticEvent} event
   */
  handleCheckboxKeyDown(event) {
    const {
      disabled,
    } = this.props

    if (disabled) {
      return
    }

    event.stopPropagation()

    // watch 'Escape' key
    if (event.keyCode === ESCAPE_KEY_CODE) {
      this.setState({
        showDropdown: false,
      })
    }
  }

  /**
   * Toggle dropdown visibility
   *
   * @param {SynteticEvent} event
   */
  handleInputContainerClick(event) {
    const {
      disabled,
    } = this.props

    if (disabled) {
      return
    }

    if (event) {
      event.stopPropagation()
    }

    this.setState({
      showDropdown: !this.state.showDropdown,
    })
  }

  /**
   * Handle search input change
   *
   * @param {SynteticEvent} event
   */
  handleSearchChange(event) {
    const {
      disabled,
    } = this.props

    if (disabled) {
      return
    }

    this.setState({
      filterText: event.target.value,
    })
  }

  /**
   * Don't close the dropdown when clicked on it
   *
   * @param {SynteticEvent} event
   */
  stopClickPropagation(event) {
    event.stopPropagation()
  }

  /**
   * Add checkbox DOM node to a list of nodes
   * "owned" by this component
   *
   * @param {ReactElement} CheckboxComponent
   */
  addCheckboxNode(CheckboxComponent) {
    if (CheckboxComponent) {
      this.checkboxes.push(CheckboxComponent.node)
    } else {
      this.checkboxes = []
    }
  }

  /**
   * Render input values
   *
   * @param {Array} value
   * @returns {ReactElement}
   */
  renderValue(value) {
    if (!Array.isArray(value)) {
      return false
    }

    value = value.map(singleValue => (
      isPlainObject(singleValue)
        ? singleValue.label
        : singleValue
    ))

    return (
      <div className={bem('selected-values')}>
        {value.join(', ')}
      </div>
    )
  }

  /**
   * Render input after values
   *
   * @returns {ReactElement}
   */
  renderSearchField() {
    return (
      <AutosizeInput
        value={this.state.filterText}
        onChange={this.handleSearchChange}
        ref={this.inputRef}
        inputClassName={bem('text', 'input')}
        id={this.inputId}
      />
    )
  }

  /**
   * Renders null option label
   *
   * @returns {ReactElement}
   */
  renderNullOption() {
    const { nullOptionLabel } = this.props

    return (
      <div className={bem('null-option')}>
        {
          nullOptionLabel
            ? nullOptionLabel
            : <FormattedMessage {...commonMessages.selectNullOption} />
        }
      </div>
    )
  }

  /**
   * Render faux combo box
   *
   * @param {Object} filteredProps
   * @param {string} inputFullClassName
   * @returns {ReactElement}
   */
  renderInput(filteredProps, inputFullClassName) {
    const {
      options = [],
      renderValue,
      showNullOptionLabel,
      showSelectAll,
      selectAllLabel,
      inputMultiselectWithPills,
      withSearch,
    } = this.props

    const valueRenderFunction = isFunction(renderValue)
      ? renderValue
      : this.renderValue

    const inputValues = Array.isArray(this.value) && this.value.map(val => {
      const option = options.find(option =>
        isPlainObject(option) && option.value === val)

      if (option) {
        return option
      } else {
        return val
      }
    })

    const inputFullClasses = composeClassName(
      inputFullClassName,
      inputMultiselectWithPills
    )

    const labelSelectAll = selectAllLabel
      ? selectAllLabel
      : <FormattedMessage {...messages.selectAll} />

    const filterText = this.state.filterText.toLowerCase()
    const filteredOptions = filterText
      ? options.filter(option => {
        return option.label.toLowerCase().indexOf(filterText) !== -1
      })
      : options

    return (
      <div
        {...filteredProps}
        className={inputFullClasses}
        ref={element => this.inputContainer = element}
        tabIndex="0"
        onClick={this.handleInputContainerClick}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onKeyDown={this.handleInputContainerKeyDown}
      >
        {
          showNullOptionLabel && Array.isArray(inputValues) && inputValues.length === 0
            ? this.renderNullOption()
            : valueRenderFunction(inputValues)
        }

        {withSearch && this.renderSearchField()}

        {this.state.showDropdown &&
          <div
            className={bem('dropdown')}
            ref={element => this.dropdown = element}
            onClick={this.stopClickPropagation}
          >
            {showSelectAll &&
              <Checkbox
                key={'selectAllCheckbox'}
                inputClassName={bem('checkbox')}
                labelClassName={bem('checkbox', 'ALL')}
                validationContainerClassName={bem('checkbox-validation-container')}
                label={labelSelectAll}
                checked={this.value.length === options.length}
                onChange={bindFunction(this.handleSelectAllChange, this)}
                onBlur={this.handleBlur}
                onKeyDown={this.handleCheckboxKeyDown}
                ref={this.addCheckboxNode}
                noValidation
              />
            }
            {filteredOptions.map(option => {
              const label = isDefined(option.description)
                //render array because label and description can be element
                ? [option.label, ' - ', option.description]
                : option.label
              return (
                <Checkbox
                  key={option.value}
                  inputClassName={bem('checkbox')}
                  labelClassName={bem('checkbox', option.value)}
                  validationContainerClassName={bem('checkbox-validation-container')}
                  label={label}
                  checked={this.value.indexOf(option.value) !== -1}
                  onChange={bindFunction(this.handleChange, this, option.value)}
                  onBlur={this.handleBlur}
                  onKeyDown={this.handleCheckboxKeyDown}
                  ref={this.addCheckboxNode}
                  disabled={option.disabled}
                  noValidation
                />
              )
            })}
          </div>
        }

      </div>
    )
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
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      groupMultiselectWithPills,
      modifiers,
      disabled,
      ...props
    } = this.props

    const {
      value,
      error,
      requirement,
      valid = true,
    } = formProps

    const hasFormProps = Object.keys(formProps).length
    this.value = hasValue(value)
      ? value
      : hasFormProps ? [] : void 0

    const classNamesProps = {
      formProps,
      inputClassName,
      labelClassName,
      secondaryLabelClassName,
      groupClassName,
      noValidation,
      modifiers,
    }

    const {
      groupFullClassName,
      labelFullClassName,
      secondaryLabelFullClassName,
      inputFullClassName,
    } = composeClassNames(classNamesProps, BLOCK_NAME)

    const groupClasses = composeClassName(
      groupFullClassName,
      groupMultiselectWithPills,
      disabled && `${BLOCK_NAME}__group_disabled`,
    )

    const filteredProps = filterInputProps(props)

    return (
      <div className={groupClasses}>
        {(label || secondaryLabel) &&
          <div className={bem('label-container')}>
            <label
              className={labelFullClassName}
              htmlFor={this.localId}
            >
              <span className={`${BLOCK_NAME}__requirement`}>
                {requirement}
              </span>
              {label}
            </label>

            <label className={secondaryLabelFullClassName}>
              {secondaryLabel}
            </label>
          </div>
        }

        {this.renderInput(filteredProps, inputFullClassName)}

        <div className={bem('validation-container')}>
          {!noValidation &&
            <ValidationMessage
              show={!valid}
              error={error}
              className={validationClassName}
            />
          }
        </div>
      </div>
    )
  }
}

export default Multiselect
