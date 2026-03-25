/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import SectionLine from '.'

describe('<SectionLine />', () => {
  describe('render()', () => {
    it('should be rendered without props', () => {
      const wrapper = shallow(<SectionLine />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with className', () => {
      const testClassName = 'test__class_name'
      const wrapper = shallow(
        <SectionLine
          className={testClassName}
        >
          {'Section line'}
        </SectionLine >
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find(`.${testClassName}`)).toHaveLength(1)
    })
    it('should be rendered with labelClassName', () => {
      const testClassName = 'test__lineClass_name'
      const wrapper = shallow(
        <SectionLine
          labelClassName={testClassName}
        >
          {'Section line'}
        </SectionLine >
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find(`.${testClassName}`)).toHaveLength(1)
    })
    it('should be rendered with lineClassName', () => {
      const testClassName = 'test__lineClass_name'
      const wrapper = shallow(
        <SectionLine
          lineClassName={testClassName}
        >
          {'Section line'}
        </SectionLine >
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find(`.${testClassName}`)).toHaveLength(1)
    })
    it('should be rendered with all classes', () => {
      const testGeneralClassName = 'test__class_name'
      const testLineClassName = 'test__lineClass_name'
      const testLabelClassName = 'test__labelClass_name'
      const wrapper = shallow(
        <SectionLine
          lineClassName={testLineClassName}
          labelClassName={testLabelClassName}
          className={testGeneralClassName}
        >
          {'Section line'}
        </SectionLine >
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find(`.${testGeneralClassName}`)).toHaveLength(1)
      expect(wrapper.find(`.${testLineClassName}`)).toHaveLength(1)
      expect(wrapper.find(`.${testLabelClassName}`)).toHaveLength(1)
    })
  })
})
