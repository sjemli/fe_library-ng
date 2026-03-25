import React, { PureComponent } from 'react'
import Autocomplete from 'react-autocomplete'
import PropTypes from 'prop-types'

import { composeClassName } from '@leveris/library-utils/components'
import { isFunction } from '@leveris/library-utils/common'
import { createBem } from '@leveris/library-utils/bem'
import { bindFunction } from '@leveris/library-utils/errors'
import { InputLayout } from '@leveris/library-input'
import { WIDTH_MODIFIER } from '@leveris/library-common/constants/input'

const bem = createBem('library-lookup')

/**
 * Component for searching while user types
 * after selection sends selected value and item outside of this component (onSelect)
 *
 * @example
 *   <Lookup
 *    label={<FormattedMessage {...messages.searchLabel} />}
 *    items={items}
 *    onChange={this.handleChange}
 *    getItemValue={this.getItemValue}
 *    renderItem={this.renderItem}
 *    onSelect={this.handleSelect}
 *    className={bem('lookup')}
 *    inputProps={{
 *      className: bem('input'),
 *    }}
 *    inline
 *   />
 *
 * @see https://github.com/reactjs/react-autocomplete
 */
export default class Lookup extends PureComponent {

  static WIDTH_MODIFIER = WIDTH_MODIFIER

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.state = {
      value: '',
    }

    this.handleChange = bindFunction(this.handleChange, this)
    this.handleSelect = bindFunction(this.handleSelect, this)
    this.renderItem = bindFunction(this.renderItem, this)
  }

  static propTypes = {
    getItemValue: PropTypes.func.isRequired,
    renderItem: PropTypes.func.isRequired,
    label: PropTypes.node.isRequired,
    secondaryLabel: PropTypes.node,
    items: PropTypes.array.isRequired,
    inline: PropTypes.bool,
    className: PropTypes.string,
    groupClassName: PropTypes.string,
    onChange: PropTypes.func,
    onSelect: PropTypes.func,
    formProps: PropTypes.object,
    inputProps: PropTypes.object,
    modifiers: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  }

  static defaultProps = {
    secondaryLabel: undefined,
    className: '',
    groupClassName: '',
    onChange: undefined,
    onSelect: undefined,
    formProps: {},
    inputProps: {},
    inline: false,
    modifiers: WIDTH_MODIFIER.M,
  }

  /**
   * Handle on select
   * @param {string|number} value
   * @param {*} item
   */
  handleSelect(value, item) {
    const {
      onSelect,
    } = this.props

    this.setState({ value: '' })

    if (isFunction(onSelect)) {
      onSelect(value, item)
    }
  }

  /**
   * Handle autocomplete change
   * @param {SyntheticEvent} event
   * @param {string} value
   */
  handleChange(event, value) {
    const {
      onChange,
    } = this.props

    this.setState({ value })
    if (isFunction(onChange)) {
      onChange(value)
    }
  }

  /**
   * Render dropdown menu
   * @param {array} items
   * @param {string} value
   * @param {Object} style
   * @return {ReactElement}
   */
  renderMenu(items, value, style) {
    if (items.length < 1) {
      return <div />
    }

    return (
      <div
        style={{ ...style, ...this.menuStyle }}
        className={bem('menu')}
      >
        {items}
      </div>
    )
  }

  /**
   * Render item wrapper in autocomplete
   * @param {Object} item
   * @param {boolean} isHighlighted
   * @return {ReactElement}
   */
  renderItem(item, isHighlighted) {
    // get react element/Symbol for render
    const renderedItem = this.props.renderItem(item, isHighlighted)
    // we need get uniq key for wrapper
    const {
      key,
    } = renderedItem || {}

    return (
      <div
        className={bem('item-wrapper', isHighlighted && 'highlighted')}
        // this will use 'undefined' instead of 'null', 'undefined' is better for performance
        key={key || undefined}
      >
        {renderedItem}
      </div>
    )
  }

  /**
   * Render component
   *
   * @return {ReactNode}
   */
  render() {
    const {
      className,
      items,
      label,
      secondaryLabel,
      formProps = {},
      getItemValue,
      inputProps: {
        className: inputClassName,
        ...inputProps
      } = {},
      renderItem, // eslint-disable-line no-unused-vars
      onChange, // eslint-disable-line no-unused-vars
      onSelect, // eslint-disable-line no-unused-vars
      inline,
      modifiers,
      ...restProps
    } = this.props

    const groupClassName = composeClassName(
      bem(),
      className,
      inline && 'inputs_inline',
    )
    const inputClassNames = composeClassName(
      bem('input'),
      'input__input',
      inline && 'inputs_inline',
      inputClassName,
    )

    return (
      <InputLayout
        label={label}
        secondaryLabel={secondaryLabel}
        formProps={formProps}
        groupClassName={groupClassName}
      >
        <Autocomplete
          items={items}
          value={this.state.value}
          onChange={this.handleChange}
          getItemValue={getItemValue}
          renderItem={this.renderItem}
          onSelect={this.handleSelect}
          renderMenu={this.renderMenu}
          inputProps={{
            className: inputClassNames,
            ...inputProps,
          }}
          wrapperProps={{
            className: modifiers,
          }}
          {...restProps}
        />
      </InputLayout>
    )
  }
}
