/* global expect */
import React from 'react'
import moment from 'moment/min/moment-with-locales'

import { mount } from 'enzyme'
import toJson from 'enzyme-to-json'
import {
  IntlProvider,
} from 'react-intl'

import DatePicker from './DatePicker'

const testDate1 = moment('2019-12-03T16:34:27.853Z')
const testDate2 = moment('2019-12-03T16:34:27.887Z')

describe('<DatePicker />', () => {
  describe('render()', () => {
    it('Render DatePicker with en moment locale', () => {
      moment.locale('en')
      const localeData = moment.localeData()

      const wrapper = mount(
        <IntlProvider
          locale={'en'}
        >
          <DatePicker
            inputName={'datePicker'}
            displayDateFormat={localeData.longDateFormat('l')}
            formProps={{
              value: testDate1,
            }}
          />
        </IntlProvider>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
  describe('render()', () => {
    it('Render DatePicker with en-gb moment locale', () => {
      moment.locale('en-gb')
      const localeData = moment.localeData()

      const wrapper = mount(
        <IntlProvider
          locale={'en'}
        >
          <DatePicker
            inputName={'datePicker'}
            displayDateFormat={localeData.longDateFormat('l')}
            formProps={{
              value: testDate2,
            }}
          />
        </IntlProvider>
      )
      expect(toJson(wrapper)).toMatchSnapshot()
    })
  })
})
