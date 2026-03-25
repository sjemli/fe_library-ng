/* global expect */
import { shallowWithIntl } from '@leveris/jest-config/utils/intl'
import toJson from 'enzyme-to-json'
import { Map } from 'immutable'

import Number from '@leveris/library-number'
import Input from '@leveris/library-input'
import * as formatters from './formatters'

describe('formatters', () => {
  describe('date', () => {
    it('should render date', () => {
      const wrapper = shallowWithIntl(
        formatters.date('2018-10-21T10:30:18.234Z')
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('dateTime', () => {
    it('should render date and time', () => {
      const wrapper = shallowWithIntl(
        formatters.dateTime('2018-10-21T10:30:18.234Z')
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('pan', () => {
    it('should render pan', () => {
      const wrapper = shallowWithIntl(
        formatters.pan('1234 1234 1234 1234')
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('link', () => {
    it('should render link', () => {
      const wrapper = shallowWithIntl(
        formatters.link('Link', Map({ id: 123 }), 'some.path', [ 'id' ], 'id')
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should render nothing', () => {
      expect(formatters.link('Link', undefined, 'some.path', [ 'id' ], 'id')).toBeFalsy()
    })
  })

  describe('currency', () => {
    it('should render currency', () => {
      const wrapper = shallowWithIntl(
        formatters.currency(123, Map({ currency: 'EUR' }), [ 'currency' ])
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })

    it('should render nothing', () => {
      expect(formatters.currency(123, undefined, [ 'currency' ])).toBeFalsy()
    })

    it('should render currency with split', () => {
      const wrapper = shallowWithIntl(
        formatters.currency(123, Map({ currency: 'EUR' }), [ 'currency' ], [], true)
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('formField', () => {
    it('should render field', () => {
      const wrapper = shallowWithIntl(
        formatters.formField(123, Map(), 'field', Input)
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render number field', () => {
      const wrapper = shallowWithIntl(
        formatters.formField(123, Map(), 'field', Number)
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render field with index', () => {
      const wrapper = shallowWithIntl(
        formatters.formField(123, Map(), 'field', Input, {}, 1)
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('money', () => {
    it('should render money model', () => {
      const wrapper = shallowWithIntl(
        formatters.money(Map({ amount: 123, currency: 'EUR' }))
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('percentage', () => {
    it('should render percentage', () => {
      const wrapper = shallowWithIntl(
        formatters.percentage(1.23, Map()))

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('boolean', () => {
    it('should render yes', () => {
      const wrapper = shallowWithIntl(
        formatters.boolean(true)
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
    it('should render no', () => {
      const wrapper = shallowWithIntl(
        formatters.boolean(false)
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })

  describe('email', () => {
    it('should render email', () => {
      const wrapper = shallowWithIntl(
        formatters.email('john.doe@leveris.com')
      )

      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
