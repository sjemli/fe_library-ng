/* global expect */
import React from 'react'
import {
  shallowWithIntl,
} from '@leveris/jest-config/utils/intl'
import toJson from 'enzyme-to-json'

import { ColoredWidget } from './ColoredWidget'

describe('<ColoredWidget />', () => {
  describe('render()', () => {
    it('should be rendered', () => {
      const wrapper = shallowWithIntl(
        <ColoredWidget
          topContent={<div>{'Top content'}</div>}
        >
          {'Content'}
        </ColoredWidget>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be rendered with empty content', () => {
      const wrapper = shallowWithIntl(
        <ColoredWidget
          emptyContent={<div>{'Empty content'}</div>}
        >
          {'Content'}
        </ColoredWidget>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be rendered with different color', () => {
      const wrapper = shallowWithIntl(
        <ColoredWidget
          backgroundColor={ColoredWidget.COLORS.INDIGO}
          topContent={<div>{'Top content'}</div>}
        >
          {'Content'}
        </ColoredWidget>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
