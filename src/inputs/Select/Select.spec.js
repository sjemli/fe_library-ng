/* global expect, jest */
import React from 'react'
import {
  screen,
  render,
  fireEvent,
  act,
  waitFor,
} from '@testing-library/react'
import { mount } from 'enzyme'
import { IntlProvider } from 'react-intl'
import Select from './Select'
// adds special assertions like toHaveTextContent
import '@testing-library/jest-dom/extend-expect'

// scrollTo isn't implemented in JSDOM
// @see https://github.com/vuejs/vue-test-utils/issues/319
Element.prototype.scrollTo = () => {}

const shortListOfOptions = [
  { label: 'Option1', value: 'value1' },
  { label: 'Option2', value: 'value2' },
  { label: 'Option3', value: 'value3', disabled: true },
]

const longListOfOptions = [
  { label: 'Option1', value: 'value1' },
  { label: 'Option2', value: 'value2' },
  { label: 'Option3', value: 'value3' },
  { label: 'Option4', value: 'value4' },
  { label: 'Option5', value: 'value5' },
  { label: 'Option6', value: 'value6' },
  { label: 'Option7', value: 'value7' },
  { label: 'Option8', value: 'value8' },
  { label: 'Option9', value: 'value9' },
  { label: 'Option10', value: 'value10' },
  { label: 'Option11', value: 'value11' },
  { label: 'Option12', value: 'value12' },
  { label: 'Option13', value: 'value13' },
  { label: 'Option14', value: 'value14' },
  { label: 'Option15', value: 'value15' },
]

const label = 'labelText'
const secondaryLabel = 'secondaryLabelText'
const groupClassName = 'selectGroupClassName'
const labelClassName = 'selectLabelClassName'
const secondaryLabelClassName = 'selectSecondaryLabelClassName'
const inputClassName = 'selectInputClassName'
const nullOptionLabel = 'NullOptionLabel'
const nullOptionValue = 'nullOptionValue'

describe('Select', () => {
  test('renders classNames', () => {
    const wrapper = mount(
      <IntlProvider locale="en">
        <Select
          label={label}
          secondaryLabel={secondaryLabel}
          options={shortListOfOptions}
          groupClassName={groupClassName}
          inputClassName={inputClassName}
          labelClassName={labelClassName}
          secondaryLabelClassName={secondaryLabelClassName}
        />
      </IntlProvider>
    )
    expect(wrapper.find('.lib-select__group').hasClass(groupClassName)).toBe(true)
    expect(
      wrapper
        .find('.lib-select-select-input__selection .lib-select__input')
        .hasClass(inputClassName)
    ).toBe(true)
    expect(wrapper.find('.lib-select__label').hasClass(labelClassName)).toBe(true)
    expect(
      wrapper
        .find('.lib-select__secondary-label')
        .hasClass(secondaryLabelClassName)
    ).toBe(true)
    expect(wrapper.find('.lib-select__label').text()).toBe(label)
  })
  test('renders label and secondary label', () => {
    const wrapper = mount(
      <IntlProvider locale="en">
        <Select
          label={label}
          secondaryLabel={secondaryLabel}
          options={shortListOfOptions}
        />
      </IntlProvider>
    )
    expect(wrapper.find('.lib-select__label').text()).toBe(label)
    expect(wrapper.find('.lib-select__secondary-label').text()).toBe(secondaryLabel)
  })
  test('renders loading state', () => {
    const select = render(
      <IntlProvider locale="en">
        <Select
          label={label}
          secondaryLabel={secondaryLabel}
          options={shortListOfOptions}
          loading={true}
        />
      </IntlProvider>
    )
    expect(select.getByRole('button')).toHaveTextContent('Loading...')
  })
  test('renders first option as initialValue if is not set', () => {
    const select = render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
        />
      </IntlProvider>
    )
    expect(select.getByRole('button')).toHaveTextContent(shortListOfOptions[0].label)
  })
  test('renders initialValue', () => {
    const select = render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
          initialValue={shortListOfOptions[1].value}
        />
      </IntlProvider>
    )
    expect(select.getByRole('button')).toHaveTextContent(shortListOfOptions[1].label)
  })
  test('renders first option as initialValue if initialValue does not exist in options', () => {
    const select = render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
          initialValue={'aaa'}
        />
      </IntlProvider>
    )
    expect(select.getByRole('button')).toHaveTextContent(shortListOfOptions[0].label)
  })
  test('renders nullOption', () => {
    const select = render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
          initialValue={shortListOfOptions[1].value}
          showNullOption={true}
          nullOptionLabel={nullOptionLabel}
          nullOptionValue={nullOptionValue}
        />
      </IntlProvider>
    )
    expect(select.getByRole('button')).toHaveTextContent(nullOptionLabel)
    const selectInput = screen.getByRole('button')
    fireEvent.click(selectInput)
    const options = screen.getAllByRole('option')
    expect(options.length).toBe(shortListOfOptions.length + 1)
  })
  test('renders disabled input', () => {
    const select = render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
          disabled={true}
        />
      </IntlProvider>
    )
    const selectInput = select.getByRole('button')
    expect(selectInput).toBeDisabled()
    fireEvent.click(selectInput)
    // options are not displayed after click on disabled select
    expect(screen.queryByRole('options')).toBeNull()
  })
  test('renders options', () => {
    render(
      <IntlProvider locale="en">
        <Select
          label={label}
          secondaryLabel={secondaryLabel}
          options={shortListOfOptions}
        />
      </IntlProvider>
    )
    const selectInput = screen.getByRole('button')
    fireEvent.click(selectInput)
    expect(screen.queryByRole('options')).toBeTruthy()

    const options = screen.getAllByRole('option')
    expect(options.length).toBe(shortListOfOptions.length)
    // search input is not displayed
    expect(screen.queryByPlaceholderText('Search')).toBeNull()
    // disabled option has attribute 'disabled'
    expect(screen.getByText(shortListOfOptions[2].label)).toHaveAttribute('disabled')
  })
  test('renders search input', () => {
    render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
          showSearch={true}
        />
      </IntlProvider>
    )
    const selectInput = screen.getByRole('button')
    fireEvent.click(selectInput)
    expect(screen.getByPlaceholderText('Search')).toBeTruthy()
  })
  test('renders searched option', () => {
    render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
          showSearch={true}
        />
      </IntlProvider>
    )
    const selectInput = screen.getByRole('button')
    fireEvent.click(selectInput)
    const searchInput = screen.getByPlaceholderText('Search')
    // search specific option label
    fireEvent.change(searchInput, { target: { value: shortListOfOptions[1].label } })
    const options = screen.getAllByRole('option')
    expect(options.length).toBe(1)
  })
  test('renders nothing found', () => {
    render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={shortListOfOptions}
          showSearch={true}
        />
      </IntlProvider>
    )
    const selectInput = screen.getByRole('button')
    fireEvent.click(selectInput)
    const searchInput = screen.getByPlaceholderText('Search')
    fireEvent.change(searchInput, { target: { value: 'aaa' } })
    expect(screen.getByText('Nothing found')).toBeTruthy()
    // options are not displayed
    expect(screen.queryByRole('options')).toBeNull()
  })
  test('renders search input when there are 15 or more options', () => {
    render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={longListOfOptions}
        />
      </IntlProvider>
    )
    const selectInput = screen.getByRole('button')
    fireEvent.click(selectInput)
    expect(screen.getByPlaceholderText('Search')).toBeTruthy()
  })
})

test('calls onChange function', () => {
  const onChange = jest.fn()
  render(
    <IntlProvider locale="en">
      <Select
        label={label}
        options={shortListOfOptions}
        initialValue={shortListOfOptions[0].value}
        onChange={onChange}
      />
    </IntlProvider>
  )
  const selectInput = screen.getByRole('button')
  fireEvent.click(selectInput)
  const option = screen.getByText(shortListOfOptions[1].label)
  fireEvent.click(option)
  expect(onChange).toHaveBeenCalledTimes(1)
})

describe('Multiselect', () => {
  test('renders 1 selected options', () => {
    act(() => {
      render(
        <IntlProvider locale="en">
          <Select
            label={label}
            options={shortListOfOptions}
            multiple
            initialValue={[shortListOfOptions[0].value]}
          />
        </IntlProvider>
      )
    })
    waitFor(() => expect(screen.getByText('1 selected')).toBeTruthy())
  })
  test('renders all selected options', () => {
    act(() => {
      render(
        <IntlProvider locale="en">
          <Select
            label={label}
            options={longListOfOptions}
            multiple={true}
            initialValue={longListOfOptions.map(option => option.value)}
          />
        </IntlProvider>
      )
    })
    waitFor(() => expect(screen.getByText('All selected')).toBeTruthy())
  })
  test('renders search input', () => {
    render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={longListOfOptions}
          multiple={true}
          showSearch={true}
        />
      </IntlProvider>
    )
    const selectInput = screen.getByRole('button')
    fireEvent.click(selectInput)
    expect(screen.getByPlaceholderText('Search')).toBeTruthy()
    const selectAllButton = screen.getByText('Select all')
    // select all options
    fireEvent.click(selectAllButton)
    expect(screen.getByText('All selected')).toBeTruthy()
    // clear all options
    const clearButton = screen.getByText('Clear')
    fireEvent.click(clearButton)
    expect(screen.getByText('Select')).toBeTruthy()
  })
  test('renders in filter', () => {
    render(
      <IntlProvider locale="en">
        <Select
          label={label}
          options={longListOfOptions}
          multiple={true}
          inFilter={true}
          initialValue={[]}
        />
      </IntlProvider>
    )
    expect(screen.getByText('All selected')).toBeTruthy()
  })
})
