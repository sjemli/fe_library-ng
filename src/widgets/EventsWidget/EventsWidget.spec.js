/* global expect, jest */
import React from 'react'
import {
  shallowWithIntl,
  mountWithIntl,
} from '@leveris/jest-config/utils/intl'
import toJson from 'enzyme-to-json'
import { fromJS } from 'immutable'

import { EventsWidget } from './EventsWidget'

describe('<EventsWidget />', () => {
  describe('render()', () => {
    it('should be rendered with loading', () => {
      const wrapper = shallowWithIntl(
        <EventsWidget
          title="Some Title"
          searchEndpoint={{}}
          getEndpoint={{}}
          entityTypesEndpoint={{}}
          getEventTypes={jest.fn()}
          resetEventTypes={jest.fn()}
          entityType="TEST"
          typesLoading
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with types loaded', () => {
      const wrapper = shallowWithIntl(
        <EventsWidget
          title="Some Title"
          searchEndpoint={{}}
          getEndpoint={{}}
          entityTypesEndpoint={{}}
          getEventTypes={jest.fn()}
          resetEventTypes={jest.fn()}
          entityType="TEST"
          typesLoading={false}
          types={fromJS({
            SOME_TYPE: 'Some type transaltion',
          })}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should load data on mount and reset on unmount', () => {
      const getEventTypes = jest.fn()
      const resetEventTypes = jest.fn()

      const wrapper = mountWithIntl(
        <EventsWidget
          title="Some Title"
          searchEndpoint={{}}
          getEndpoint={{}}
          entityTypesEndpoint={{}}
          getEventTypes={getEventTypes}
          resetEventTypes={resetEventTypes}
          entityType="TEST"
          entityId={1}
          typesLoading
          listLoading
        />
      )

      expect(getEventTypes).toHaveBeenCalledWith(
        'TEST',
        {},
        undefined,
      )

      wrapper.unmount()
      expect(resetEventTypes).toHaveBeenCalledTimes(1)
    })
  })
})
