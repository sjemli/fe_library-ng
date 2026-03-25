/* global expect, jest */
import React from 'react'
import { List, fromJS } from 'immutable'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { VerticalTabs } from './VerticalTabs'

describe('<VerticalTabs />', () => {
  let props = {}
  beforeEach(() => {
    props = {
      title: 'VerticalTabs',
      allTabs: fromJS([
        {
          id: 'tab1',
          label: 'tab1',
        },
        {
          id: 'tab2',
          label: 'tab2',
          children: [
            {
              id: 'tab1',
              label: 'tab1',
            },
            {
              id: 'tab2',
              label: 'tab2',
              children: [
                {
                  id: 'tab1',
                  label: 'tab1',
                },
                {
                  id: 'tab3',
                  label: 'tab3',
                },
              ],
            },
            {
              id: 'tab3',
              label: 'tab3',
            },
          ],
        },
        {
          id: 'tab3',
          label: 'tab3',
        },
      ]),
    }
  })

  describe('render()', () => {
    it('should render component with required props', () => {
      const requiredProps = {
        allTabs: List(),
      }
      const wrapper = shallow(<VerticalTabs {...requiredProps} />)

      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render with tabs', () => {
      const wrapper = shallow(<VerticalTabs {...props} />)

      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render active tab', () => {
      const activeProps = {
        ...props,
        activeTab: 'tab3',
      }

      const wrapper = shallow(<VerticalTabs {...activeProps} />)

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('Function testing', () => {
    let addTabsGroup = undefined
    let removeTabsGroup = undefined
    let setActiveTab = undefined
    beforeEach(() => {
      addTabsGroup = jest.fn()
      removeTabsGroup = jest.fn()
      setActiveTab = jest.fn()
    })
    describe('componentDidMount', () => {
      it('should component did mount add tabs', () => {
        const props = {
          groupName: 'group1',
          tabs: [
            {
              id: 'tab1',
              label: 'tab1',
            },
          ],
          allTabs: [],
          active: 'tab1',
          addTabsGroup,
        }
        shallow(<VerticalTabs {...props} />)

        expect(addTabsGroup).toBeCalledTimes(1)
        // Arguments test
        expect(addTabsGroup).nthCalledWith(1, 'group1', [
          {
            id: 'tab1',
            label: 'tab1',
          },
        ], 'tab1')
      })
    })
    describe('componentWillUnmount', () => {
      it('should component will unmount call actions', () => {
        const props = {
          groupName: 'group1',
          allTabs: [],
          removeTabsGroup,
        }
        const wrapper = shallow(<VerticalTabs {...props} />)

        expect(removeTabsGroup).not.toBeCalled()

        wrapper.unmount()

        expect(removeTabsGroup).toBeCalledTimes(1)
        // Arguments test
        expect(removeTabsGroup).nthCalledWith(1, 'group1')
      })
    })
    describe('setActiveTab', () => {
      it('should be called setActiveTab', () => {
        const props = {
          title: 'VerticalTabs',
          allTabs: fromJS([
            {
              id: 'tab1',
              label: 'tab1',
            },
          ]),
          groupName: 'group1',
          setActiveTab,
        }

        const wrapper = shallow(<VerticalTabs {...props} />)
        expect(toJson(wrapper)).toMatchSnapshot()
        wrapper.find('.vertical-tabs__tab_tab1').simulate('click')

        expect(setActiveTab).toBeCalledTimes(1)
        expect(setActiveTab).nthCalledWith(1, 'group1', 'tab1')
      })
    })
  })
})
