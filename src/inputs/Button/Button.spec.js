/* global expect, jest */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Button, { BLOCK_NAME } from './Button'

/**
 * Helper for testing form conccected button
 * @param {Object} wrapper
 * @param {string} type
 */
const buttonFormTest = (wrapper, type) => {
  it('should be button component dirty', () => {
    wrapper.setProps({
      formStatusProps: {
        dirty: true,
      },
    })
    const props = wrapper.find('button').props()

    expect(toJson(wrapper)).toMatchSnapshot()
    expect(props.type).toEqual(type)
    expect(props.disabled).toBeFalsy()
  })
  it('should be button component submitting', () => {
    wrapper.setProps({
      submittingText: 'Submitting',
      formStatusProps: {
        dirty: true,
        submitting: true,
      },
    })
    const props = wrapper.find('button').props()

    expect(toJson(wrapper)).toMatchSnapshot()
    expect(wrapper.find('button').text()).toEqual('Submitting')
    expect(props.type).toEqual(type)
    expect(props.disabled).toBeTruthy()
    expect(wrapper.find(`.${BLOCK_NAME}_submitting`).length).toEqual(1)
  })
}

describe('<Button />', () => {
  describe('render()', () => {
    it('should component be rendered without props', () => {
      const wrapper = shallow(<Button />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    describe('Type Submit', () => {
      const wrapper = shallow(<Button type="submit">{'Button'}</Button>)
      it('should be button rendered without props', () => {
        const props = wrapper.find('button').props()

        expect(toJson(wrapper)).toMatchSnapshot()
        expect(wrapper.find('button').text()).toEqual('Button')
        expect(props.type).toEqual('submit')
        expect(props.disabled).toBeTruthy()
      })
      buttonFormTest(wrapper, 'submit')
    })
    describe('Type Button', () => {
      const wrapper = shallow(<Button type="button">{'Button'}</Button>)
      it('should be button rendered without props', () => {
        const props = wrapper.find('button').props()

        expect(toJson(wrapper)).toMatchSnapshot()
        expect(wrapper.find('button').text()).toEqual('Button')
        expect(props.type).toEqual('button')
        expect(props.disabled).toBeFalsy()
      })
      buttonFormTest(wrapper, 'button')
    })
    describe('Type Reset', () => {
      const wrapper = shallow(<Button type="reset">{'Button'}</Button>)
      it('should be button rendered without props', () => {
        const props = wrapper.find('button').props()

        expect(toJson(wrapper)).toMatchSnapshot()
        expect(wrapper.find('button').text()).toEqual('Button')
        expect(props.type).toEqual('reset')
        expect(props.disabled).toBeFalsy()
      })
    })
    describe('className', () => {
      const wrapper = shallow(<Button>{'Button'}</Button>)
      it('should be default classNames setting', () => {
        expect(wrapper.find('button').props().className)
          .toEqual(`${BLOCK_NAME} ${BLOCK_NAME}_primary`)
      })
      it('should be use own className', () => {
        wrapper.setProps({
          className: 'test-class',
        })
        expect(wrapper.find('button').props().className)
          .toEqual(`${BLOCK_NAME} ${BLOCK_NAME}_primary test-class`)
      })
    })
  })
  describe('Events', () => {
    const mockClick = jest.fn()
    const mockBlur = jest.fn()
    const wrapper = shallow(
      <Button
        onClick={mockClick}
        onBlur={mockBlur}
      >
        {'Test Button'}
      </Button>
    )

    it('onClick', () => {
      wrapper.find('button').simulate('click')

      expect(mockClick.mock.calls.length).toEqual(1)
    })
    it('onBlur', () => {
      wrapper.find('button').simulate('blur')

      expect(mockBlur.mock.calls.length).toEqual(1)
    })
  })

})
