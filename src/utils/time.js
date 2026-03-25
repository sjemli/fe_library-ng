import moment from 'moment'

import { SERVER_DATE_FORMAT } from '@leveris/library-common/constants/general'

import { isDefined, isFunction, isNil } from './common'
import { median } from './math'

/* parametrization constants */
const POLLUTION_THRESHOLD = 2000 // in ms
const NUMBER_OF_SAMPLES = 2
const RECONNECT_TRIES = 3
const TIME_BETWEEN_SYNC = 1000 // in ms
const TIME_BETWEEN_SYNC_TRYAGAIN = 60000 // in ms

/* package variables */
var timeDeltas = []
var syncing = false
var CURRENT_API = undefined
var reconnectTry = 0

/**
 * Emit one request for server time
 */
const syncTick = () => {
  if (isNil(CURRENT_API)) {
    return
  }

  const t0 = performance.now()

  fetch(CURRENT_API).then(response => response.ok
    ? response.text()
    : Promise.reject(new Error())
  ).catch(() => Promise.resolve(undefined)).then(time => {
    if (isDefined(time)) {
      reconnectTry = 0
      if (String(time).charAt(0) === '"') {
        //@info double wrapped string patch
        time = JSON.parse(time)
      }

      const last = timeDeltas[timeDeltas.length - 1]
      const t1 = performance.now()

      if (moment(time).isValid()) {
        const normalizedServerTime = moment.utc(time)
        const delta = normalizedServerTime.diff(moment()) - ((t1 - t0) / 2)

        //prevent pollution of average by great delta between samples
        if (isDefined(last) && Math.abs(last - delta) > POLLUTION_THRESHOLD) {
          //samples were polluted
          timeDeltas = [delta]
        } else {
          //samples in bounds or new
          timeDeltas.push(delta)
        }
      }
    }

    if (timeDeltas.length < NUMBER_OF_SAMPLES) {
      //aggregate values to compensate for delta differences
      if (reconnectTry <= RECONNECT_TRIES) {
        reconnectTry++
        setTimeout(syncTick, TIME_BETWEEN_SYNC)
      } else {
        reconnectTry = 0
        setTimeout(syncTick, TIME_BETWEEN_SYNC_TRYAGAIN)
      }
    } else {
      //reduce aggregated differences into single value, calculate median value
      timeDeltas = [median(timeDeltas)]
    }
  })
}

/**
 * Return server time if known or client time if unknown
 *
 * @return {moment}
 */
export const serverTime = () => {
  const last = timeDeltas[timeDeltas.length - 1]
  return isDefined(last)
    ? moment().add(last)
    : moment()
}

/**
 * @see Utils object method now
 *
 * @returns {Date}
 */
export const now = () => serverTime().toDate()

/**
 * This is just an alias for serverTime
 * @returns {moment}
 */
export const momentNow = () => serverTime()

/**
 * Start synchronization with server time
 *
 * @param {string} api - url of time endpoint
 */
export const synchronizeTime = api => {
  CURRENT_API = api
  if (!syncing) {
    syncTick()
    syncing = true
  }
}

/**
 * Recursive function for find closest possible date by tested criteria
 * @example closestPossibleDate(Date.now(), (date) => date.isSame(Date.now(), 'd')) =>
 *  Date.now() + 1 day
 * @param {string|moment} [date=momentNow] Start date for find first possible date
 * @param {function} [conditionChecker] Check function (moment):boolean true when date is disabled
 * @param {string} [key=d] see https://momentjs.com/docs/#/manipulating/add/
 * @param {number} [num=1] see https://momentjs.com/docs/#/manipulating/add/
 * @return {moment}
 */
export const closestPossibleDate = (date = momentNow(), conditionChecker, key = 'd', num = 1) => {
  const mDate = moment(date, SERVER_DATE_FORMAT)

  if (!isFunction(conditionChecker) || !mDate.isValid()) {
    return mDate
  }

  if (conditionChecker(mDate)) {
    return closestPossibleDate(mDate.add(num, key), conditionChecker, key, num)
  }

  return mDate
}

/**
 * Check if any is moment object
 * @param {*} _
 * @return {boolean}
 */
export const isMoment = _ => moment.isMoment(_)
