/* global expect */
import React from 'react'
import { List, Map } from 'immutable'
import { shallow } from 'enzyme'
import toJson from 'enzyme-to-json'

import FormattedMessage from '@leveris/library-formatted-message'

import { GuidePost } from './GuidePost'

describe('<GuidePost />', () => {
  const menuItems = List([
    Map({
      id: 'bad-item-1',
      linkTo: 'link.to.part.one',
      title: <FormattedMessage
        id={'title1'}
        description={'Test title'}
        defaultMessage={'Bad Title 1'}
      />,
      className: 'item-1-class-name',
      params: { param1: 'value1' },
      footer: 'someFooter1',
      content: <div>{'content 1'}</div>,
    }),
    Map({
      id: 'an-item-2',
      linkTo: 'link',
      title: <FormattedMessage
        id={'title2'}
        description={'Test title'}
        defaultMessage={'A title 2'}
      />,
      className: 'item-2-class-name',
      params: {},
      footer: 'someFooter 2',
      content: <div>{'content 2'}</div>,
    }),
    Map({
      id: 'an-item-2',
      linkTo: 'link',
      title: undefined,
      className: 'item-2-class-name',
      params: {},
      footer: 'someFooter 2',
      content: <div>{'content 2'}</div>,
    }),
  ])

  describe('render()', () => {
    it('should be rendered with menu items', () => {
      const wrapper = shallow(
        <GuidePost
          menuItems={menuItems}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be rendered with some blockName', () => {
      const wrapper = shallow(
        <GuidePost
          menuItems={menuItems}
          blockName="some-block-name"
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be rendered with class name', () => {
      const wrapper = shallow(
        <GuidePost
          menuItems={menuItems}
          className="guidepost-class-name"
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should be rendered not sorted', () => {
      const wrapper = shallow(
        <GuidePost
          menuItems={menuItems}
          sort={false}
        />
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
