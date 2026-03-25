/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import { SharedGuidePostDashboard } from './SharedGuidePostDashboard'

describe('@leveris/library-shared-guide-post-dashboard', () => {
  describe('render()', () => {
    let wrapper = undefined
    beforeEach(() => {
      wrapper = shallow(
        <SharedGuidePostDashboard
          heading={{ id: 'test.id', defaultMessage: 'Teast heading message' }}
          sharedNamespace="Test namespace"
          rootPathName="test"
          match={{}}
          navigationDropdownSetActive={() => {}}
          hasRights={() => {}}
        />
      )
    })
    it('should be render without props', () => {
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
