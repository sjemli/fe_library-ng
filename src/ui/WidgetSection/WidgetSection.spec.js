
/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import WidgetSection from '.'

describe('<WidgetSection />', () => {
  describe('render()', () => {
    it('should be rendered with label and className', () => {
      const testClassName = 'test__class_name'
      const wrapper = shallow(
        <WidgetSection
          key={'widget-section-key'}
          label={<span>{'test label'}</span>}
          className={testClassName}
        >
          {'widget section'}
        </WidgetSection >
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with label and actions', () => {
      const wrapper = shallow(
        <WidgetSection
          key={'widget-section-key'}
          label={<span>{'test label'}</span>}
          actions={[
            {
              id: 'test action',
              title: <span>{'test action'}</span>,
            },
          ]}
        >
          {'widget section'}
        </WidgetSection >
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
