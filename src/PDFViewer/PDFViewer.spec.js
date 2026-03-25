/* global expect */
import React from 'react'
import { fromJS } from 'immutable'

import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import PDFViewer from './PDFViewer'
import {
  REDUCER_NAME,
  createDownloadUrl,
  createCombinedId,
} from '@leveris/library-download'

const combinedId = createCombinedId('fakIdDocument', 'fakeIdFile')
const state = {
  library: {
    [REDUCER_NAME]: fromJS({
      tokens: {
        [combinedId]: {
          downloadToken: 'fakeDownloadToken',
        },
      },
    }),
  },
}

describe('<PDFViewer />', () => {
  describe('render()', () => {
    it('should be rendered with file loaded from DMS', () => {
      const wrapper = shallow(
        <PDFViewer
          file={createDownloadUrl(state)(combinedId)}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should be rendered with file which is instance of Blob', () => {
      const wrapper = shallow(
        <PDFViewer
          file={{
            size: 85409,
            type: 'application/octet-stream',
          }}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
