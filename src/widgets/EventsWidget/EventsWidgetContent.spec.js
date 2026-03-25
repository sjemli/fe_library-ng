/* global expect */
import React from 'react'
import { shallowWithIntl } from '@leveris/jest-config/utils/intl'
import toJson from 'enzyme-to-json'
import { fromJS } from 'immutable'

import { EventsWidgetContent } from './EventsWidgetContent'

describe('<EventsWidgetContent />', () => {
  describe('render()', () => {
    it('should render nothing without types', () => {
      const wrapper = shallowWithIntl(
        <EventsWidgetContent />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render widget with types', () => {
      const wrapper = shallowWithIntl(
        <EventsWidgetContent types={fromJS({})} />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
