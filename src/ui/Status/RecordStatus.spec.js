/* global expect */
import React from 'react'
import { shallow, mount } from 'enzyme'
import toJson from 'enzyme-to-json'

import { RecordStatus } from './'
import { STATUS } from './constants'

describe('<RecordStatus />', () => {
  describe('render()', () => {
    it('should be rendered with status current', () => {
      const wrapper = shallow(
        <RecordStatus
          status={STATUS.CURRENT}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with classname', () => {
      const testClassName = 'testClassName'
      const wrapper = mount(
        <RecordStatus
          status={STATUS.CURRENT}
          className={testClassName}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('div').hasClass(testClassName)).toEqual(true)
    })
  })
})
