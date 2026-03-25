import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Map, fromJS } from 'immutable'
import { connect } from 'react-redux'
import { injectIntl } from 'react-intl'

import FormattedMessage, { messageShape } from '@leveris/library-formatted-message'
import ModalInput from '@leveris/library-modal-input'
import Table, { TableExpandedRow } from '@leveris/library-table'
import RadioGroup from '@leveris/library-radio-group'
import Radio from '@leveris/library-radio'
import commonMessages from '@leveris/library-common/messages/common'
import { hideModal } from '@leveris/library-modal'
import { isIntlMessage, decorate, isFunction } from '@leveris/library-utils/common'
import { bindFunction } from '@leveris/library-utils/errors'
import { createBem } from '@leveris/library-utils/bem'

const bem = createBem('lib-select-picker')

const TABLE_COLUMNS_TYPES = {
  RADIO: 'radio',
}
const TABLE_COLUMNS = [
  TABLE_COLUMNS_TYPES.RADIO,
]

/**
 * Select picker component
 * Combination of input and popup window
 * Clicking on input opens popup window with selection mechanism inside it
 * Selection is presented in a form of table with radio buttons
 * Table row may be expandable in order to see detailed info
 * @example
 * <SelectPicker
 *  label={<FormattedMessage {...messages.label} />}
 *  header={<FormattedMessage {...messages.header} />}
 *  subheader={<FormattedMessage {...messages.subheader} />}
 *  inputName={'test'}
 *  inputClassName={'inputClassName'}
 *  labelClassName={'labelClassName'}
 *  groupClassName={'groupClassName'}
 *  showNullOption
 *  options={[
 *    {
 *      label: 'label1',
 *      value: 'value1',
 *      data: data,
 *    },
 *    {
 *      label: 'label2',
 *      value: 'value2',
 *      noExpandedRow, // do now show expanded row for this option
 *    }
 *  ]}
 *  formOptions={
 *    validationOptions: {
 *      required: true,
 *    },
 *  }
 *  renderExpandedRow={this.renderExpandedRow} // render function for detail
 * />
 */
export class SelectPicker extends Component {

  static propTypes = {
    validationClassName: PropTypes.string,
    groupClassName: PropTypes.string,
    inputClassName: PropTypes.string,
    labelClassName: PropTypes.string,
    secondaryLabelClassName: PropTypes.string,
    modifiers: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
    label: PropTypes.node,
    secondaryLabel: PropTypes.node,
    header: PropTypes.node,
    subheader: PropTypes.node,
    initialValue: PropTypes.string,
    disabled: PropTypes.bool,
    formProps: PropTypes.object,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        labelMessage: messageShape,
        value: PropTypes.string,
        disabled: PropTypes.bool,
        noExpandedRow: PropTypes.bool,
      })
    ),
    renderExpandedRow: PropTypes.func,
    showNullOption: PropTypes.bool,
    nullOptionValue: PropTypes.any,
    nullOptionLabel: PropTypes.node,
    nullOptionLabelMessage: PropTypes.object,
    onChange: PropTypes.func,
    hideModal: PropTypes.func.isRequired,
    shouldAutoExpandSelectedValue: PropTypes.bool,
    shouldHideModal: PropTypes.bool,
  }

  static defaultProps = {
    validationClassName: undefined,
    groupClassName: undefined,
    inputClassName: undefined,
    labelClassName: undefined,
    secondaryLabelClassName: undefined,
    modifiers: undefined,
    label: undefined,
    secondaryLabel: undefined,
    header: undefined,
    subheader: undefined,
    initialValue: undefined,
    disabled: false,
    formProps: {},
    options: [],
    showNullOption: false,
    nullOptionValue: '',
    nullOptionLabel: undefined,
    nullOptionLabelMessage: commonMessages.selectPickerNullOption,
    renderExpandedRow: undefined,
    onChange: undefined,
    shouldAutoExpandSelectedValue: false,
    shouldHideModal: true,
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleSubmit = bindFunction(this.handleSubmit, this)
    this.handleChange = bindFunction(this.handleChange, this)
    this.renderInputValue = bindFunction(this.renderInputValue, this)
    this.tableRef = React.createRef()

    this.state = {
      value: this.props.initialValue,
    }
  }

  /**
   * Handle input change
   * @param {SyntheticEvent} event
   */
  handleChange(event) {
    const {
      target: {
        value,
      } = {},
    } = event

    this.setState({ value })

    if (this.props.shouldAutoExpandSelectedValue) {
      this.tableRef.current.handleExpandedClick(`radio-${value}`)
    }
  }

  /**
   * Handle submit data
   */
  async handleSubmit() {
    const {
      hideModal,
      formProps,
      onChange,
    } = this.props

    const { value } = this.state
    const expandedRowKey = `radio-${value}`
    const tableInstance = this.tableRef.current

    if (!tableInstance?.state?.expandedRow[expandedRowKey]) {
      await tableInstance?.handleExpandedClick(expandedRowKey)
    }

    if (isFunction(onChange)) {
      await onChange(value)
    }

    if (isFunction(formProps.onChange)) {
      formProps.onChange(value)
    }

    if (this.props.shouldHideModal) {
      const modalId = `MI_MODAL_${this.props.formProps.inputName}`
      hideModal(modalId)
    }
  }

  /**
   * Prepare table data
   *
   * @param {Immutable.List} data
   * @return {Object}
   */
  prepareTableData(data) {
    const {
      renderExpandedRow,
    } = this.props
    const immutableData = fromJS(data)

    const hasRenderExpandedRowFunction = isFunction(renderExpandedRow)

    return {
      body: immutableData.map(item => {
        const isExpandableRow = hasRenderExpandedRowFunction && !item.get('noExpandedRow')
        return {
          key: `radio-${item.get('value')}`,
          component: isExpandableRow
            ? TableExpandedRow
            : undefined,
          renderExpandedRow: isExpandableRow && bindFunction(renderExpandedRow, null, item),
          data: TABLE_COLUMNS.map(name => ({
            key: `radio-${item.get('value')}_${name}`,
            className: bem('column', name),
            type: Table.COLUMN_TYPES.TEXT,
            data: this.renderCell(name, item),
            onClick: selectedItem => {
              const selectedValue = selectedItem.target.querySelector('input')?.value
              return this.handleChange({
                target: {
                  value: selectedValue,
                },
              })
            },
          })),
        }}).toJS(),
    }
  }

  /**
   * Render cell
   *
   * @param {string} column
   * @param {Immutable.Map} item
   * @return {ReactElement}
   */
  renderCell(column, item) {
    if (column === TABLE_COLUMNS_TYPES.RADIO) {
      const label = item.get('label', '')
      const labelMessage = item.get('labelMessage', Map()).toJS()
      const radioLabel = isIntlMessage(labelMessage)
        ? <FormattedMessage {...labelMessage} />
        : label

      return (
        <Radio
          value={item.get('value')}
          modifiers={['input_table']}
          label={radioLabel}
          inline
          labelClassName={bem('radio')}
          labelContainerClassName={bem('radio-label-container')}
        />
      )
    }

    return column
  }

  /**
   * Render input value
   * @param {String} value
   * @return {String}
   */
  renderInputValue(value) {
    const {
      options,
      intl: { formatMessage },
    } = this.props

    const foundValue = options.find(option => option.value === value) || {}

    if (isIntlMessage(foundValue.labelMessage)) {
      return formatMessage(foundValue.labelMessage)
    }

    return foundValue.label
  }

  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    const {
      options,
      showNullOption,
      nullOptionValue,
      nullOptionLabel,
      nullOptionLabelMessage,
      formProps = {},
      shouldAutoExpandSelectedValue,
      ...restProps
    } = this.props

    const updatedOptions = showNullOption
      ? [
        {
          label: nullOptionLabel,
          value: nullOptionValue,
          labelMessage: nullOptionLabelMessage,
          noExpandedRow: true,
        },
        ...options,
      ]
      : options

    return (
      <ModalInput
        renderInputValue={this.renderInputValue}
        formProps={formProps}
        onSubmit={this.handleSubmit}
        modalClassName={bem('modal')}
        {...restProps}
      >
        <RadioGroup
          groupClassName={bem('group')}
          inputName={'selectPicker'}
          initialValue={formProps.value || updatedOptions[0].value}
          formProps={{ value: this.state.value }}
          onChange={this.handleChange}
        >
          <Table
            data={this.prepareTableData(updatedOptions)}
            singleExpandedDetailOnly={shouldAutoExpandSelectedValue}
            ref={this.tableRef}
            showExpandedToggle
            modifiers={[
              Table.NOT_RESPONSIBLE,
            ]}
          />
        </RadioGroup>
      </ModalInput>
    )
  }

}

const mapDispatchToProps = {
  hideModal,
}

export default decorate(
  connect(undefined, mapDispatchToProps),
  injectIntl,
)(SelectPicker)

