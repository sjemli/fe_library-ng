/* global expect */
import React from 'react'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import Tree from './Tree'

const tree = [
  {
    id: 'fruits',
    label: 'Fruits',
    children: [
      {
        id: 'orange',
        label: 'Orange',
      },
      {
        id: 'pineapple',
        label: 'Pineapple',
        children: [],
      },
      {
        id: 'apples',
        label: 'Apples',
        children: [
          {
            id: 'macintosh',
            label: 'Macintosh',
          },
          {
            id: 'fuji',
            label: 'Fuji',
          },
        ],
      },
      {
        id: 'bananas',
        label: 'Bananas',
      },
      {
        id: 'test',
        label: 'Test',
      },
    ],
  },
  {
    id: 'vegetables',
    label: 'Vegetables',
  },
]

describe('<Tree />', () => {
  describe('render()', () => {
    it('should be rendered tree', () => {
      const wrapper = shallow(<Tree tree={tree} />)
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
