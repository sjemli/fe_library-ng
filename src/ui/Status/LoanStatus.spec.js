/* global expect */
import React from 'react'
import { shallow, mount } from 'enzyme'
import toJson from 'enzyme-to-json'

import { LoanStatus } from './'
import { STATUS } from './constants'

describe('<LoanStatus />', () => {
  describe('render()', () => {
    it('should be rendered with status new', () => {
      const wrapper = shallow(
        <LoanStatus
          status={STATUS.NEW}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with classname', () => {
      const testClassName = 'testClassName'
      const wrapper = mount(
        <LoanStatus
          status={STATUS.ACTIVE}
          className={testClassName}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
      expect(wrapper.find('div').hasClass(testClassName)).toEqual(true)
    })
  })
})
