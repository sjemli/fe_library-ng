/* global expect */
import React from 'react'
import { shallowWithIntl } from '@leveris/jest-config/utils/intl'
import toJson from 'enzyme-to-json'
import { fromJS } from 'immutable'

import { EventsWidgetTable } from './EventsWidgetTable'

describe('<EventsWidgetTable />', () => {
  describe('render()', () => {
    it('should render empty table without data', () => {
      const wrapper = shallowWithIntl(
        <EventsWidgetTable />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with data', () => {
      const wrapper = shallowWithIntl(
        <EventsWidgetTable
          results={fromJS([
            {
              createdAt: '2018-08-21T10:13:14',
              type: 'SOME_TYPE',
              info: 'Some info text',
            },
          ])}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with data and types', () => {
      const wrapper = shallowWithIntl(
        <EventsWidgetTable
          results={fromJS([
            {
              createdAt: '2018-08-21T10:13:14',
              type: 'SOME_TYPE',
              info: 'Some info text',
            },
          ])}
          types={fromJS({
            SOME_TYPE: 'Some type transaltion',
          })}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
