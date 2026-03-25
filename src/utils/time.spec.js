/* global expect */
import moment from 'moment'
import { SERVER_DATE_FORMAT, DATE_FORMAT } from '@leveris/library-common/constants/general'
import {
  closestPossibleDate,
  isMoment,
} from './time'

describe('@leveris/library-utils/time', () => {
  describe('closestPossibleDate', () => {
    let mNow = undefined
    let t1m = undefined
    // eslint-disable-next-line require-jsdoc
    const createIsDisabledate = testDate => date => date.isBefore(testDate, 'day')
    beforeEach(() => {
      mNow = moment('2018-11-30', SERVER_DATE_FORMAT)
      t1m = mNow.add(1, 'M')
    })
    it('should find clossest posible date with default setting', () => {
      expect(closestPossibleDate(mNow).format(DATE_FORMAT)).toBe(mNow.format(DATE_FORMAT))
    })

    it('should find clossest posible date with isDisableDate', () => {
      const isDisableDate = createIsDisabledate(t1m)
      expect(closestPossibleDate(mNow, isDisableDate).format(DATE_FORMAT))
        .toBe(t1m.format(DATE_FORMAT))
    })
    it('should find clossest posible date with all params', () => {
      const isDisableDate = createIsDisabledate(t1m)
      expect(closestPossibleDate(mNow, isDisableDate, 'M').format(DATE_FORMAT))
        .toBe(t1m.format(DATE_FORMAT))

      expect(closestPossibleDate(mNow, isDisableDate, 'd', 5).format(DATE_FORMAT))
        .toBe(t1m.format(DATE_FORMAT))
    })
  })
  describe('isMoment', () => {
    it('should be default', () => {
      expect(isMoment()).toBeFalsy()
    })
    it('should be string date', () => {
      expect(isMoment('2019-01-01')).toBeFalsy()
    })
    it('should be string', () => {
      expect(isMoment('Lorem')).toBeFalsy()
    })
    it('should be date obj', () => {
      expect(isMoment(new Date())).toBeFalsy()
    })
    it('should be moment', () => {
      expect(isMoment(moment())).toBeTruthy()
    })
  })
})
